import { useSearchParams } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import Chip from '../components/Chip';
import SearchForm from '../components/SearchForm';
import RestaurantCard from '../components/RestaurantCard';
import { Loading, ErrorMessage } from '../components/Status';
import type { Restaurant } from '../types';

export default function RestaurantsPage() {
  useDocumentTitle('Restaurants');
  const [params, setParams] = useSearchParams();
  const category = params.get('category') ?? '';
  const q = params.get('q') ?? '';

  const categories = useFetch<string[]>('/api/categories');
  const restaurants = useFetch<Restaurant[]>(`/api/restaurants?${params.toString()}`);

  const update = (next: { category?: string; q?: string }) => {
    const merged = { category, q, ...next };
    const p = new URLSearchParams();
    if (merged.category) p.set('category', merged.category);
    if (merged.q) p.set('q', merged.q);
    setParams(p);
  };

  return (
    <>
      <h1 className="text-4xl font-bold sm:text-5xl">
        What are you <span className="text-brand">craving</span>?
      </h1>

      <div className="mt-6">
        <SearchForm value={q} onSearch={(value) => update({ q: value })} />
      </div>

      <section aria-label="Filter by category" className="mt-6">
        <ul className="flex flex-wrap gap-3">
          {categories.data?.map((name) => (
            <li key={name}>
              <Chip pressed={name === category} onClick={() => update({ category: name === category ? '' : name })}>
                {name}
              </Chip>
            </li>
          ))}
        </ul>
      </section>

      <section aria-label="Restaurant list" className="mt-6">
        {restaurants.loading && <Loading />}
        {restaurants.error && <ErrorMessage message={restaurants.error} />}
        {restaurants.data && (
          <p role="status" className="sr-only">
            {restaurants.data.length} restaurants found
          </p>
        )}
        {restaurants.data?.length === 0 && <p>No restaurants found.</p>}
        {restaurants.data && restaurants.data.length > 0 && (
          <ul className="grid gap-4 lg:grid-cols-2">
            {restaurants.data.map((r) => (
              <RestaurantCard key={r._id} restaurant={r} />
            ))}
          </ul>
        )}
      </section>
    </>
  );
}