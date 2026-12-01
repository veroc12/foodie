import 'dotenv/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express, { type NextFunction, type Request, type Response } from 'express';
import { connectDB } from './config/db.js';
import restaurants from './routes/restaurants.js';
import cart from './routes/cart.js';
import orders from './routes/orders.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();

app.use(express.json());
app.use('/images', express.static(path.join(__dirname, 'public/images')));
app.use('/api', restaurants, cart, orders);

const clientDist = path.join(__dirname, '../client/dist');
app.use(express.static(clientDist));
app.use((_req, res) => {
  res.sendFile(path.join(clientDist, 'index.html'));
});

app.use('/api', (_req, res) => res.status(404).json({ error: 'Not found' }));

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err);
  res.status(500).json({ error: 'Server error' });
});

const port = Number(process.env.PORT) || 3000;

connectDB()
  .then(() => app.listen(port, () => console.log(`Server su http://localhost:${port}`)))
  .catch((err) => console.error('Errore MongoDB:', err));