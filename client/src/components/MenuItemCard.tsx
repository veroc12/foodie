import Card from './Card';
import QuantityStepper from './QuantityStepper';
import { formatPrice } from '../lib/format';
import type { MenuItem } from '../types';

interface Props {
  item: MenuItem;
  quantity: number;
  onChange: (quantity: number) => void;
}

export default function MenuItemCard({ item, quantity, onChange }: Props) {
  return (
    <li>
      <Card className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="text-xl font-semibold">{item.name}</h3>
          {item.description && <p className="mt-1">{item.description}</p>}
          <p className="mt-4 font-bold">{formatPrice(item.priceCents)}</p>
        </div>
        <QuantityStepper label={item.name} value={quantity} onChange={onChange} />
      </Card>
    </li>
  );
}