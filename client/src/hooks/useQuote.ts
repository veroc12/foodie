import { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext';
import { postJson } from '../lib/api';
import type { Quote } from '../types';

interface State {
  quote: Quote | null;
  loading: boolean;
  error: string | null;
}

export function useQuote(): State {
  const { cart } = useCart();
  const [state, setState] = useState<State>({ quote: null, loading: false, error: null });
  const key = JSON.stringify(cart.lines.map((l) => [l.itemId, l.quantity]));

  useEffect(() => {
    if (!cart.restaurantId || cart.lines.length === 0) {
      setState({ quote: null, loading: false, error: null });
      return;
    }
    const controller = new AbortController();
    setState((s) => ({ ...s, loading: true, error: null }));

    postJson<Quote>(
      '/api/cart/quote',
      {
        restaurantId: cart.restaurantId,
        items: cart.lines.map(({ itemId, quantity }) => ({ itemId, quantity })),
      },
      controller.signal
    )
      .then((quote) => setState({ quote, loading: false, error: null }))
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setState({ quote: null, loading: false, error: err instanceof Error ? err.message : 'Unknown error' });
      });

    return () => controller.abort();
  }, [key, cart.restaurantId]);

  return state;
}