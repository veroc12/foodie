import { Link } from 'react-router-dom';
import Card from './Card';
import { formatPrice } from '../lib/format';
import type { Restaurant } from '../types';

export default function RestaurantCard({ restaurant }: { restaurant: Restaurant }) {
  const { _id, name, tags, image, deliveryFeeCents } = restaurant;
  const freeDelivery = deliveryFeeCents === 0;

  return (
    <li>
      <Card className="flex h-full flex-col gap-4 sm:flex-row">
        {image && (
          <img
            src={image}
            alt={`${name} dish`}
            loading="lazy"
            className="h-44 w-full rounded object-cover sm:h-40 sm:w-60 sm:shrink-0"
          />
        )}
        <div className="flex flex-1 flex-col justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold">{name}</h2>
            <p className="mt-1">{tags.join(' - ')}</p>
            <p className={`mt-3 font-semibold ${freeDelivery ? 'text-leaf' : ''}`}>
              {freeDelivery ? 'Free delivery' : `Delivery ${formatPrice(deliveryFeeCents)}`}
            </p>
          </div>
          <Link to={`/restaurants/${_id}`} className="self-end py-2 font-bold underline underline-offset-4">
            View menu<span className="sr-only"> of {name}</span>
          </Link>
        </div>
      </Card>
    </li>
  );
}