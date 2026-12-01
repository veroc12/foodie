import { useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import Card from '../components/Card';
import { ButtonLink } from '../components/Button';
import type { OrderConfirmation } from '../types';

export default function ConfirmationPage() {
  useDocumentTitle('Order confirmed');
  const order = useLocation().state as OrderConfirmation | null;
  const { clear } = useCart();

  useEffect(() => {
    if (order) clear();
  }, [order]);

  if (!order) return <Navigate to="/restaurants" replace />;

  return (
    <Card className="mx-auto mt-6 max-w-xl text-center sm:p-10">
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="mx-auto size-14 text-ink"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" className="fill-lime" />
        <path d="m8 12 3 3 5-6" />
      </svg>

      <h1 className="mt-4 text-3xl font-bold text-brand">Order confirmed</h1>
      <p className="mt-2 text-xl font-bold">Your food is on its way.</p>
      <p className="mt-3">
        {order.restaurantName} is preparing your order. We’ll keep you updated on its progress.
      </p>
      <p className="mt-2 text-sm">Order number: {order.orderId}</p>

      <ButtonLink to="/restaurants" className="mt-6">
        Back to restaurants
      </ButtonLink>
    </Card>
  );
}