export interface DrawerProps { open: boolean; onClose?: ()=>void; title?: React.ReactNode; subtitle?: React.ReactNode; children?: React.ReactNode; footer?: React.ReactNode; width?: number; /** dim the page behind */ overlay?: boolean; style?: React.CSSProperties; }
export declare function Drawer(props: DrawerProps): JSX.Element|null;
