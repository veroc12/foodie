import { Link } from 'react-router-dom';

export default function CartBar({ count }: { count: number }) {
  return (
    <div className="fixed inset-x-4 bottom-4 z-10 mx-auto max-w-xl">
      <div className="flex items-center justify-between rounded-xl bg-ink px-6 py-2 text-white shadow-lg">
        <p aria-live="polite">
          {count} {count === 1 ? 'item' : 'items'}
        </p>
        <Link
          to="/cart"
          className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4 focus-visible:outline-white"
        >
          Go to cart
        </Link>
      </div>
    </div>
  );
}