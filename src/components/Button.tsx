import type { ReactNode } from 'react';
import { playSound } from '../lib/sound';
import './Button.css';

interface ButtonProps {
  children: ReactNode;
  onClick: () => void;
  variant?: 'primary' | 'icon';
  /** Wajib untuk tombol yang isinya hanya ikon. */
  label?: string;
}

export function Button({ children, onClick, variant = 'primary', label }: ButtonProps) {
  function handleClick() {
    playSound('tap');
    onClick();
  }

  return (
    <button type="button" className={`button button--${variant}`} aria-label={label} onClick={handleClick}>
      <span className="button__face">{children}</span>
    </button>
  );
}
