import { Schema, model } from 'mongoose';

const menuItemSchema = new Schema({
  name: { type: String, required: true },
  description: String,
  priceCents: { type: Number, required: true, min: 0 },
});

const restaurantSchema = new Schema({
  name: { type: String, required: true },
  category: { type: String, required: true },
  tags: { type: [String], default: [] },
  description: String,
  address: String,
  image: String,
  deliveryFeeCents: { type: Number, default: 0 },
  minOrderCents: { type: Number, default: 0 },
  deliveryTime: { min: Number, max: Number },
  menu: { type: [menuItemSchema], default: [] },
});

export default model('Restaurant', restaurantSchema);