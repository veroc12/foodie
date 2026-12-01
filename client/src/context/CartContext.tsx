import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export interface CartLine {
  itemId: string;
  name: string;
  priceCents: number;
  quantity: number;
}

interface Cart {
  restaurantId: string | null;
  restaurantName: string;
  lines: CartLine[];
}

interface CartContextValue {
  cart: Cart;
  itemCount: number;
  getQuantity: (itemId: string) => number;
  setQuantity: (
    restaurant: { id: string; name: string },
    item: { id: string; name: string; priceCents: number },
    quantity: number
  ) => void;
  clear: () => void;
}

const EMPTY: Cart = { restaurantId: null, restaurantName: '', lines: [] };
const STORAGE_KEY = 'foodie-cart';

function load(): Cart {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Cart) : EMPTY;
  } catch {
    return EMPTY;
  }
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Cart>(load);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      /* storage non disponibile: il carrello resta in memoria */
    }
  }, [cart]);

  const value = useMemo<CartContextValue>(
    () => ({
      cart,
      itemCount: cart.lines.reduce((sum, l) => sum + l.quantity, 0),
      getQuantity: (itemId) => cart.lines.find((l) => l.itemId === itemId)?.quantity ?? 0,
      setQuantity: (restaurant, item, quantity) =>
        setCart((prev) => {
          const base: Cart =
            prev.restaurantId === restaurant.id
              ? prev
              : { restaurantId: restaurant.id, restaurantName: restaurant.name, lines: [] };

          const exists = base.lines.some((l) => l.itemId === item.id);
          let lines: CartLine[];
          if (quantity <= 0) lines = base.lines.filter((l) => l.itemId !== item.id);
          else if (exists) lines = base.lines.map((l) => (l.itemId === item.id ? { ...l, quantity } : l));
          else lines = [...base.lines, { itemId: item.id, name: item.name, priceCents: item.priceCents, quantity }];

          return lines.length ? { ...base, lines } : EMPTY;
        }),
      clear: () => setCart(EMPTY),
    }),
    [cart]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}