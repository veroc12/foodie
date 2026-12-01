import { useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useQuote } from '../hooks/useQuote';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { postJson } from '../lib/api';
import { TIME_SLOTS } from '../lib/slots';
import { formatPrice } from '../lib/format';
import BackLink from '../components/BackLink';
import Card from '../components/Card';
import PriceSummary from '../components/PriceSummary';
import { Field, inputClass } from '../components/Field';
import { Button } from '../components/Button';
import { Loading, ErrorMessage } from '../components/Status';
import type { OrderConfirmation } from '../types';

type Payment = 'card' | 'paypal';

interface FormState {
  fullName: string;
  phone: string;
  timeSlot: string;
  address: string;
  notes: string;
  payment: Payment;
}

function FormSection({ step, title, children }: { step: number; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={`step-${step}`}>
      <Card>
        <h2 id={`step-${step}`} className="flex items-center gap-3 text-xl font-bold">
          <span aria-hidden="true" className="grid size-6 place-items-center rounded-full bg-lime text-xs font-bold">
            {step}
          </span>
          {title}
        </h2>
        <div className="mt-4">{children}</div>
      </Card>
    </section>
  );
}

export default function CheckoutPage() {
  useDocumentTitle('Checkout');
  const navigate = useNavigate();
  const { cart } = useCart();
  const { quote, error: quoteError } = useQuote();

  const [form, setForm] = useState<FormState>({
    fullName: '',
    phone: '',
    timeSlot: TIME_SLOTS[0],
    address: '',
    notes: '',
    payment: 'card',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  if (!cart.restaurantId) return <Navigate to="/cart" replace />;
  if (quote && !quote.canCheckout) return <Navigate to="/cart" replace />;
  if (!quote) return quoteError ? <ErrorMessage message={quoteError} /> : <Loading />;

  const set =
    (field: keyof FormState) =>
    (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [field]: e.target.value }));

  const valid =
    form.fullName.trim() !== '' &&
    form.address.trim() !== '' &&
    form.phone.replace(/\D/g, '').length >= 6 &&
    form.timeSlot !== '';

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!valid || submitting) return;
    setSubmitting(true);
    setSubmitError(null);
    try {
      const order = await postJson<OrderConfirmation>('/api/orders', {
        restaurantId: cart.restaurantId,
        items: cart.lines.map(({ itemId, quantity }) => ({ itemId, quantity })),
        customer: form,
      });
      navigate('/order-confirmed', { replace: true, state: order });
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Unknown error');
      setSubmitting(false);
    }
  };

  return (
    <>
      <BackLink to="/cart">Back to cart</BackLink>
      <h1 className="mt-6 text-3xl font-bold text-brand">Last step</h1>
      <p className="font-semibold">Delivery and payment</p>
      <p className="text-sm">Tell us where and when you’d like your order.</p>

      <div className="mt-6 grid gap-6 md:grid-cols-[minmax(0,1fr)_20rem] lg:grid-cols-[minmax(0,1fr)_24rem]">
        <form id="checkout-form" onSubmit={submit} className="space-y-6">
          <FormSection step={1} title="Delivery details">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="fullName" label="Full name" className="sm:col-span-2">
                <input id="fullName" required autoComplete="name" value={form.fullName} onChange={set('fullName')} className={inputClass} />
              </Field>
              <Field id="phone" label="Phone number">
                <input id="phone" type="tel" required autoComplete="tel" value={form.phone} onChange={set('phone')} className={inputClass} />
              </Field>
              <Field id="timeSlot" label="Select a time">
                <select id="timeSlot" required value={form.timeSlot} onChange={set('timeSlot')} className={inputClass}>
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>{slot}</option>
                  ))}
                </select>
              </Field>
              <Field id="address" label="Address" className="sm:col-span-2">
                <input id="address" required autoComplete="street-address" value={form.address} onChange={set('address')} className={inputClass} />
              </Field>
              <Field id="notes" label="Notes for the courier" optional className="sm:col-span-2">
                <textarea
                  id="notes"
                  rows={3}
                  placeholder="Doorbell, floor, other delivery instructions"
                  value={form.notes}
                  onChange={set('notes')}
                  className={inputClass}
                />
              </Field>
            </div>
          </FormSection>

          <FormSection step={2} title="Payment methods">
            <fieldset className="flex gap-8">
              <legend className="sr-only">Payment method</legend>
              {(['card', 'paypal'] as const).map((method) => (
                <label key={method} className="flex min-h-11 items-center gap-2">
                  <input
                    type="radio"
                    name="payment"
                    value={method}
                    checked={form.payment === method}
                    onChange={set('payment')}
                    className="size-5 accent-ink"
                  />
                  {method === 'card' ? 'Card' : 'PayPal'}
                </label>
              ))}
            </fieldset>
          </FormSection>
        </form>

        <aside aria-label="Order summary">
          <Card>
            <h2 className="text-center text-2xl font-bold">Order Summary</h2>
            <p className="mt-4 font-semibold">{quote.restaurant.name}</p>
            <ul className="mt-3 space-y-2">
              {quote.lines.map((line) => (
                <li key={line.itemId} className="flex justify-between gap-4 font-semibold">
                  <span>{line.quantity} x {line.name}</span>
                  <span>{formatPrice(line.totalCents)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4">
              <PriceSummary quote={quote} />
            </div>

            {submitError && <div className="mt-4"><ErrorMessage message={submitError} /></div>}

            <Button type="submit" form="checkout-form" disabled={!valid || submitting} className="mt-6 w-full">
              {submitting ? 'Placing order…' : 'Place the order'}
            </Button>
            <p className="mt-4 text-center text-xs">By placing your order, you agree to the terms of service.</p>
          </Card>
        </aside>
      </div>
    </>
  );
}