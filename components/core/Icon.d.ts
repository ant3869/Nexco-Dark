export interface IconProps {
  /** Lucide icon name in PascalCase, e.g. "Package", "Sparkles", "ListTodo" */
  name: string;
  size?: number;
  strokeWidth?: number;
  color?: string;
  style?: React.CSSProperties;
}
export declare function Icon(props: IconProps): JSX.Element;
