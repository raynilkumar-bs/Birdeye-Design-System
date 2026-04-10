import { ButtonHTMLAttributes } from 'react';
import './Button.css';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style of the button */
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  /** Size of the button */
  size?: 'sm' | 'md' | 'lg';
  /** Button label text */
  label: string;
}

export function Button({
  variant = 'primary',
  size = 'md',
  label,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`aero-btn aero-btn--${variant} aero-btn--${size}`}
      {...props}
    >
      {label}
    </button>
  );
}
