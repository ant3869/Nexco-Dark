export interface ModalProps { open: boolean; onClose?: ()=>void; title?: React.ReactNode; children?: React.ReactNode; footer?: React.ReactNode; width?: number; style?: React.CSSProperties; }
export declare function Modal(props: ModalProps): JSX.Element|null;
