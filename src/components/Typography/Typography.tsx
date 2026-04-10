import { CSSProperties, ReactNode } from 'react';
import './Typography.css';

export type TypographyLevel =
  | 'display'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'body1'
  | 'body2'
  | 'small';

export type TypographyWeight = 'light' | 'regular' | 'medium' | 'bold';

export interface TypographyProps {
  /** The type scale level */
  level?: TypographyLevel;
  /** Font weight variant */
  weight?: TypographyWeight;
  /** Text color — accepts any CSS color or a design token variable */
  color?: string;
  /** The element to render (defaults based on level) */
  as?: keyof JSX.IntrinsicElements;
  /** Content */
  children: ReactNode;
}

const defaultElement: Record<TypographyLevel, keyof JSX.IntrinsicElements> = {
  display: 'h1',
  h1: 'h1',
  h2: 'h2',
  h3: 'h3',
  body1: 'p',
  body2: 'p',
  small: 'span',
};

export function Typography({
  level = 'body1',
  weight = 'regular',
  color,
  as,
  children,
}: TypographyProps) {
  const Tag = as || defaultElement[level];
  const className = `aero-${level}-${weight}`;
  const style: CSSProperties = color ? { color } : {};

  return (
    <Tag className={className} style={style}>
      {children}
    </Tag>
  );
}
