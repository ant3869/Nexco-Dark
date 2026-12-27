export interface TableColumn { key: string; label: React.ReactNode; align?: 'left'|'right'|'center'; width?: number|string; mono?: boolean; muted?: boolean; sortable?: boolean; sortValue?: (row:any)=>any; render?: (row:any)=>React.ReactNode; }
export interface TableProps { columns?: TableColumn[]; rows?: any[]; rowKey?: string; onRowClick?: (row:any)=>void; dense?: boolean; sortable?: boolean; empty?: React.ReactNode; maxHeight?: number|string; style?: React.CSSProperties; }
export declare function Table(props: TableProps): JSX.Element;
