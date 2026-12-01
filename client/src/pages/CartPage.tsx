import { useCart } from '../context/CartContext';
import { useQuote } from '../hooks/useQuote';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import BackLink from '../components/BackLink';
import Card from '../components/Card';
import QuantityStepper from '../components/QuantityStepper';
import PriceSummary from '../components/PriceSummary';
import { Button, ButtonLink } from '../components/Button';
import { ErrorMessage } from '../components/Status';
import { formatPrice } from '../lib/format';

export default function CartPage() {
  useDocumentTitle('Cart');
  const { cart, setQuantity } = useCart();
  const { quote, error } = useQuote();

  if (!cart.restaurantId) {
    return (
      <>
        <BackLink to="/restaurants">Browse restaurants</BackLink>
        <h1 className="mt-6 text-3xl font-bold text-brand">No restaurant has been selected.</h1>
        <p className="font-semibold">Your cart</p>
        <Card className="mx-auto mt-10 max-w-xl text-center">
          <h2 className="text-xl font-bold">Your cart is empty.</h2>
          <p className="mt-2">Choose something delicious to get started.</p>
          <ButtonLink to="/restaurants" className="mt-6">Choose a restaurant</ButtonLink>
        </Card>
      </>
    );
  }

  const restaurant = { id: cart.restaurantId, name: cart.restaurantName };

  return (
    <>
      <BackLink to={`/restaurants/${cart.restaurantId}`}>Back to menu</BackLink>
      <h1 className="mt-6 text-3xl font-bold text-brand">{cart.restaurantName}</h1>
      <h2 className="font-semibold">Your cart</h2>

      <div className="mt-4 grid gap-6 md:grid-cols-[minmax(0,1fr)_20rem] lg:grid-cols-[minmax(0,1fr)_24rem]">
        <ul className="space-y-4">
          {cart.lines.map((line) => (
            <li key={line.itemId}>
              <Card className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-semibold">{line.name}</h3>
                  <p className="mt-4 font-bold">{formatPrice(line.priceCents * line.quantity)}</p>
                </div>
                <QuantityStepper
                  label={line.name}
                  value={line.quantity}
                  onChange={(q) =>
                    setQuantity(restaurant, { id: line.itemId, name: line.name, priceCents: line.priceCents }, q)
                  }
                />
              </Card>
            </li>
          ))}
        </ul>

        <aside aria-label="Order summary">
          <Card>
            <h2 className="text-center text-2xl font-bold">Summary</h2>
            <div className="mt-4">
              {quote && <PriceSummary quote={quote} />}
              {error && <ErrorMessage message={error} />}
            </div>

            {quote?.belowMinimum && (
              <p role="alert" className="mt-4 rounded-lg bg-banner p-3 text-center">
                Add {formatPrice(quote.missingCents)} to reach the minimum order.
              </p>
            )}

            <div className="mt-6 flex justify-center">
              {quote?.canCheckout ? (
                <ButtonLink to="/checkout">Continue to checkout</ButtonLink>
              ) : (
                <Button disabled>Continue to checkout</Button>
              )}
            </div>
          </Card>
        </aside>
      </div>
    </>
  );
}