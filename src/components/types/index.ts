// Common types for the component library

export interface BaseProps {
  className?: string;
  id?: string;
}

export type Size = 'sm' | 'md' | 'lg';
export type Variant = 'primary' | 'secondary' | 'outline' | 'ghost';
export type Status = 'success' | 'warning' | 'error' | 'info';