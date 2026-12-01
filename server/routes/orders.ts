import { Router } from 'express';
import { buildQuote } from './cart.js';

const router = Router();
const PAYMENTS: string[] = ['card', 'paypal'];
const text = (v: unknown) => (typeof v === 'string' ? v.trim() : '');

// POST /api/orders  { restaurantId, items, customer: { fullName, phone, timeSlot, address, notes?, payment } }
router.post('/orders', async (req, res) => {
  const customer = (req.body?.customer ?? {}) as Record<string, unknown>;
  const fullName = text(customer.fullName);
  const phone = text(customer.phone);
  const address = text(customer.address);
  const timeSlot = text(customer.timeSlot);
  const payment = text(customer.payment);

  if (!fullName || !phone || !address || !timeSlot || !PAYMENTS.includes(payment)) {
    return res.status(400).json({ error: 'Please fill in all required fields' });
  }

  const result = await buildQuote(req.body);
  if (!result.ok) return res.status(result.status).json({ error: result.error });
  if (!result.quote.canCheckout) {
    return res.status(400).json({ error: 'Minimum order not reached' });
  }

  res.status(201).json({
    orderId: 'FD-' + Math.floor(100000 + Math.random() * 900000),
    restaurantName: result.quote.restaurant.name,
    status: 'confirmed',
    payment: 'simulated',
    totalCents: result.quote.totalCents,
  });
});

export default router;