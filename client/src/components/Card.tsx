import type { ReactNode } from 'react';

export default function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-lg border border-stone-300 bg-white p-4 sm:p-6 ${className}`}>{children}</div>
  );
}