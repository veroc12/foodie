import { Router } from 'express';
import mongoose from 'mongoose';
import Restaurant from '../models/Restaurant.js';

export interface QuoteLine {
  itemId: string;
  name: string;
  unitPriceCents: number;
  quantity: number;
  totalCents: number;
}

export interface Quote {
  restaurant: { id: string; name: string };
  lines: QuoteLine[];
  subtotalCents: number;
  deliveryCents: number;
  totalCents: number;
  minOrderCents: number;
  belowMinimum: boolean;
  missingCents: number;
  canCheckout: boolean;
}

export type QuoteResult =
  | { ok: true; quote: Quote }
  | { ok: false; status: number; error: string };

export async function buildQuote(body: unknown): Promise<QuoteResult> {
  const { restaurantId, items } = (body ?? {}) as { restaurantId?: unknown; items?: unknown };

  if (typeof restaurantId !== 'string' || !mongoose.isValidObjectId(restaurantId) || !Array.isArray(items)) {
    return { ok: false, status: 400, error: 'Invalid request' };
  }
  const restaurant = await Restaurant.findById(restaurantId);
  if (!restaurant) return { ok: false, status: 404, error: 'Restaurant not found' };

  const lines: QuoteLine[] = [];
  for (const entry of items as { itemId?: unknown; quantity?: unknown }[]) {
    const quantity = Number(entry?.quantity);
    const item = restaurant.menu.find((m) => m._id.toString() === String(entry?.itemId));
    if (!item || !Number.isInteger(quantity) || quantity < 1 || quantity > 99) continue;
    lines.push({
      itemId: item._id.toString(),
      name: item.name,
      unitPriceCents: item.priceCents,
      quantity,
      totalCents: item.priceCents * quantity,
    });
  }

  const subtotalCents = lines.reduce((sum, l) => sum + l.totalCents, 0);
  const deliveryCents = lines.length ? restaurant.deliveryFeeCents : 0;
  const missingCents = Math.max(0, restaurant.minOrderCents - subtotalCents);

  return {
    ok: true,
    quote: {
      restaurant: { id: restaurant._id.toString(), name: restaurant.name },
      lines,
      subtotalCents,
      deliveryCents,
      totalCents: subtotalCents + deliveryCents,
      minOrderCents: restaurant.minOrderCents,
      belowMinimum: lines.length > 0 && missingCents > 0,
      missingCents,
      canCheckout: lines.length > 0 && missingCents === 0,
    },
  };
}

const router = Router();

// POST /api/cart/quote  { restaurantId, items: [{ itemId, quantity }] }
router.post('/cart/quote', async (req, res) => {
  const result = await buildQuote(req.body);
  if (!result.ok) return res.status(result.status).json({ error: result.error });
  res.json(result.quote);
});

export default router;