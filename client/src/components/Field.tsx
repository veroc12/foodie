import type { ReactNode } from 'react';

export const inputClass =
  'min-h-11 w-full rounded-lg border border-stone-400 bg-white px-3 py-2 placeholder:text-stone-500';

interface FieldProps {
  id: string;
  label: string;
  optional?: boolean;
  className?: string;
  children: ReactNode;
}

export function Field({ id, label, optional = false, className = '', children }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-sm font-medium">
        {label}
        {optional && <span className="font-normal"> (optional)</span>}
      </label>
      <div className="mt-1">{children}</div>
    </div>
  );
}