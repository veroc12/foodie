import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

export default function BackLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className="inline-block py-2 font-bold underline underline-offset-4">
      {children}
    </Link>
  );
}