import { Router } from 'express';
import mongoose from 'mongoose';
import Restaurant from '../models/Restaurant.js';

const router = Router();
const escapeRegex = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// GET /api/categories
router.get('/categories', async (_req, res) => {
  res.json(await Restaurant.distinct('category'));
});

// GET /api/restaurants?category=Vegan&q=salad  (no menu)
router.get('/restaurants', async (req, res) => {
  const { category, q } = req.query;
  const filter: Record<string, unknown> = {};

  if (typeof category === 'string' && category) filter.category = category;
  if (typeof q === 'string' && q.trim()) {
    const rx = new RegExp(escapeRegex(q.trim()), 'i');
    filter.$or = [{ name: rx }, { category: rx }, { tags: rx }];
  }

  res.json(await Restaurant.find(filter).select('-menu'));
});

// GET /api/restaurants/:id  (with menu)
router.get('/restaurants/:id', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: 'Invalid restaurant id' });
  }
  const restaurant = await Restaurant.findById(req.params.id);
  if (!restaurant) return res.status(404).json({ error: 'Restaurant not found' });
  res.json(restaurant);
});

export default router;