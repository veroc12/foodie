import 'dotenv/config';
import mongoose from 'mongoose';
import Restaurant from '../models/Restaurant.js';

const dish = (name: string, description: string, priceCents: number) => ({ name, description, priceCents });

const restaurants = [
  {
    name: 'Just Salad', category: 'Vegan', tags: ['Healthy', 'Vegan'],
    description: 'Pick one of our signature bowls or make your own.',
    address: 'Via del Corso 120, Rome', image: '/images/salad.jpg',
    deliveryFeeCents: 0, minOrderCents: 750, deliveryTime: { min: 20, max: 30 },
    menu: [
      dish('Autumn salad', 'Pumpkin, smoked tofu, chestnuts, peanut-cinnamon dressing and pomegranate.', 1000),
      dish('Green power bowl', 'Kale, avocado, edamame, quinoa and lemon tahini.', 950),
      dish('Mediterranean bowl', 'Chickpeas, cucumber, olives, cherry tomatoes and hummus.', 900),
      dish('Falafel wrap', 'Falafel, red cabbage, pickles and garlic yogurt-free sauce.', 800),
      dish('Fresh green juice', 'Apple, spinach, celery and ginger.', 450),
    ],
  },
  {
    name: 'Veggie Garden', category: 'Vegan', tags: ['Plant-based', 'Vegan'],
    description: 'Colorful plant-based comfort food.',
    address: 'Via dei Coronari 45, Rome', image: '/images/veggie.jpg',
    deliveryFeeCents: 250, minOrderCents: 1000, deliveryTime: { min: 25, max: 35 },
    menu: [
      dish('Vegan burger', 'Lentil patty, lettuce, tomato and vegan mayo.', 1100),
      dish('Buddha bowl', 'Brown rice, roasted vegetables, tofu and sesame.', 1050),
      dish('Zucchini noodles', 'Zucchini spaghetti with cashew pesto.', 1000),
      dish('Sweet potato fries', 'Baked fries with paprika dip.', 550),
      dish('Chia pudding', 'Coconut milk, chia seeds and mango.', 500),
    ],
  },
  {
    name: 'Sakura Sushi', category: 'Sushi', tags: ['Japanese', 'Sushi'],
    description: 'Fresh sushi made every day.',
    address: 'Via Nazionale 88, Rome', image: '/images/sushi.jpg',
    deliveryFeeCents: 300, minOrderCents: 1500, deliveryTime: { min: 30, max: 45 },
    menu: [
      dish('Salmon nigiri (4 pcs)', 'Fresh salmon on seasoned rice.', 900),
      dish('California roll (8 pcs)', 'Crab, avocado and cucumber.', 950),
      dish('Spicy tuna roll (8 pcs)', 'Tuna, spicy mayo and sesame.', 1050),
      dish('Poke bowl', 'Rice, salmon, avocado, edamame and seaweed.', 1250),
      dish('Miso soup', 'Tofu, wakame and spring onion.', 400),
    ],
  },
  {
    name: 'Tokyo Roll', category: 'Sushi', tags: ['Japanese', 'Fusion'],
    description: 'Creative rolls and Japanese street food.',
    address: 'Viale Trastevere 210, Rome', image: '/images/tokyo.jpg',
    deliveryFeeCents: 0, minOrderCents: 1800, deliveryTime: { min: 30, max: 40 },
    menu: [
      dish('Dragon roll (8 pcs)', 'Eel, avocado and teriyaki sauce.', 1300),
      dish('Veggie maki (6 pcs)', 'Cucumber, carrot and avocado.', 700),
      dish('Gyoza (6 pcs)', 'Pan-fried pork dumplings.', 650),
      dish('Chicken katsu', 'Crispy chicken cutlet with rice and curry.', 1200),
      dish('Mochi (3 pcs)', 'Assorted ice cream mochi.', 550),
    ],
  },
  {
    name: 'Pizzeria da Gino', category: 'Pizza', tags: ['Italian', 'Pizza'],
    description: 'Roman-style thin crust pizza.',
    address: 'Viale Parioli 15, Rome', image: '/images/pizza.jpg',
    deliveryFeeCents: 200, minOrderCents: 1000, deliveryTime: { min: 25, max: 40 },
    menu: [
      dish('Margherita', 'Tomato, mozzarella and basil.', 700),
      dish('Diavola', 'Tomato, mozzarella and spicy salami.', 900),
      dish('Quattro formaggi', 'Mozzarella, gorgonzola, fontina and parmesan.', 1000),
      dish('Carciofi e prosciutto', 'Artichokes, ham and mozzarella.', 1050),
      dish('Tiramisù', 'Classic homemade tiramisù.', 550),
    ],
  },
  {
    name: 'Napoli Slice', category: 'Pizza', tags: ['Italian', 'Neapolitan'],
    description: 'Soft Neapolitan pizza baked in a wood oven.',
    address: 'Piazza Navona 7, Rome', image: '/images/napoli.jpg',
    deliveryFeeCents: 0, minOrderCents: 1200, deliveryTime: { min: 20, max: 35 },
    menu: [
      dish('Marinara', 'Tomato, garlic and oregano.', 600),
      dish('Napoli', 'Tomato, mozzarella, anchovies and capers.', 900),
      dish('Bufala', 'Tomato, buffalo mozzarella and basil.', 1100),
      dish('Calzone', 'Ricotta, ham and mozzarella.', 950),
      dish('Fried pizzetta', 'Fried dough with tomato and mozzarella.', 500),
    ],
  },
];

const uri = process.env.MONGODB_URI;
if (!uri) throw new Error('MONGODB_URI is not set');

await mongoose.connect(uri);
await Restaurant.deleteMany({});
await Restaurant.insertMany(restaurants);
console.log('Database popolato');
await mongoose.disconnect();