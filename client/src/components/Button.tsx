import type { ButtonHTMLAttributes } from 'react';
import { Link, type LinkProps } from 'react-router-dom';

const base =
  'inline-flex min-h-11 items-center justify-center rounded-xl bg-ink px-6 py-3 font-semibold text-white hover:bg-black disabled:cursor-not-allowed disabled:bg-stone-300 disabled:text-ink';

export function Button({ className = '', ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button {...props} className={`${base} ${className}`} />;
}

export function ButtonLink({ className = '', ...props }: LinkProps) {
  return <Link {...props} className={`${base} ${className}`} />;
}