import { formatPrice } from '../lib/format';
import type { Quote } from '../types';

function Row({ label, value, total = false }: { label: string; value: string; total?: boolean }) {
  return (
    <div className={`flex justify-between ${total ? 'mt-2 border-t border-stone-300 pt-3 font-bold' : ''}`}>
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}

export default function PriceSummary({ quote }: { quote: Quote }) {
  return (
    <dl className="space-y-2">
      <Row label="Subtotal" value={formatPrice(quote.subtotalCents)} />
      <Row label="Delivery" value={formatPrice(quote.deliveryCents)} />
      <Row label="Total" value={formatPrice(quote.totalCents)} total />
    </dl>
  );
}