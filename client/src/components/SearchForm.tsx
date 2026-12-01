import { useEffect, useState, type FormEvent } from 'react';
import { Button } from './Button';
import { Field, inputClass } from './Field';

interface Props {
  value: string;
  onSearch: (value: string) => void;
}

export default function SearchForm({ value, onSearch }: Props) {
  const [text, setText] = useState(value);
  useEffect(() => {
    setText(value);
  }, [value]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    onSearch(text.trim());
  };

  return (
    <form role="search" onSubmit={submit} className="flex items-end gap-2">
      <Field id="search" label="Search for a restaurant or cuisine" className="max-w-xl flex-1">
        <input id="search" type="search" value={text} onChange={(e) => setText(e.target.value)} className={inputClass} />
      </Field>
      <Button type="submit">Find food</Button>
    </form>
  );
}