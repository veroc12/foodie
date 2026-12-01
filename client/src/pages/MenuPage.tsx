import { useParams } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useCart } from '../context/CartContext';
import BackLink from '../components/BackLink';
import Chip from '../components/Chip';
import MenuItemCard from '../components/MenuItemCard';
import CartBar from '../components/CartBar';
import { Loading, ErrorMessage } from '../components/Status';
import { formatPrice } from '../lib/format';
import type { RestaurantDetail } from '../types';

export default function MenuPage() {
  const { id } = useParams<{ id: string }>();
  const { data: restaurant, loading, error } = useFetch<RestaurantDetail>(id ? `/api/restaurants/${id}` : null);
  const { cart, itemCount, getQuantity, setQuantity } = useCart();
  useDocumentTitle(restaurant?.name ?? 'Menu');

  const count = restaurant && cart.restaurantId === restaurant._id ? itemCount : 0;

  return (
    <div className="pb-24">
      <BackLink to="/restaurants">Back to restaurants</BackLink>
      {loading && <Loading />}
      {error && <ErrorMessage message={error} />}

      {restaurant && (
        <>
          <h1 className="mt-4 text-3xl font-bold">{restaurant.name}</h1>
          {restaurant.description && <p className="mt-1">{restaurant.description}</p>}

          <ul className="mt-4 flex flex-wrap gap-3">
            <li>
              <Chip>
                {restaurant.deliveryFeeCents === 0
                  ? 'Free delivery'
                  : `Delivery ${formatPrice(restaurant.deliveryFeeCents)}`}
              </Chip>
            </li>
            <li><Chip>Minimum order {formatPrice(restaurant.minOrderCents)}</Chip></li>
            <li><Chip>{restaurant.deliveryTime.min} - {restaurant.deliveryTime.max} min</Chip></li>
          </ul>

          <h2 className="mt-10 text-3xl font-bold">Menu</h2>
          <ul className="mt-4 max-w-3xl space-y-4">
            {restaurant.menu.map((item) => (
              <MenuItemCard
                key={item._id}
                item={item}
                quantity={getQuantity(item._id)}
                onChange={(q) =>
                  setQuantity(
                    { id: restaurant._id, name: restaurant.name },
                    { id: item._id, name: item.name, priceCents: item.priceCents },
                    q
                  )
                }
              />
            ))}
          </ul>

          {count > 0 && <CartBar count={count} />}
        </>
      )}
    </div>
  );
}