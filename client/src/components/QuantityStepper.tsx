interface Props {
    label: string;
    value: number;
    onChange: (value: number) => void;
  }
  
  const btn =
    'grid size-11 place-items-center rounded-lg bg-ink text-lg text-white hover:bg-black disabled:cursor-not-allowed disabled:bg-stone-300 disabled:text-ink';
  
  export default function QuantityStepper({ label, value, onChange }: Props) {
    return (
      <div role="group" aria-label={`Quantity of ${label}`} className="flex items-center gap-3">
        <button type="button" className={btn} disabled={value <= 0} onClick={() => onChange(value - 1)} aria-label={`Remove one ${label}`}>
          <span aria-hidden="true">−</span>
        </button>
        <output aria-live="polite" className="w-6 text-center">
          {value}
        </output>
        <button type="button" className={btn} disabled={value >= 99} onClick={() => onChange(value + 1)} aria-label={`Add one ${label}`}>
          <span aria-hidden="true">+</span>
        </button>
      </div>
    );
  }