
export interface KeyData {
  id: string;
  label: string;
  colSpan?: number;
  row?: number;
  align?: 'left' | 'center' | 'right';
  isGhost?: boolean;
}

export interface MousePos {
  x: number;
  y: number;
}
