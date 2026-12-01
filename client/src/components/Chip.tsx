import type { ReactNode } from 'react';

interface ChipProps {
  children: ReactNode;
  onClick?: () => void;
  pressed?: boolean;
}

export default function Chip({ children, onClick, pressed = false }: ChipProps) {
  const base = 'rounded-full px-4 py-2 text-sm font-medium shadow-md';

  if (!onClick) return <span className={`${base} bg-white`}>{children}</span>;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={pressed}
      className={`${base} min-h-11 cursor-pointer ${pressed ? 'bg-ink text-white' : 'bg-white hover:bg-stone-100'}`}
    >
      {children}
    </button>
  );
}