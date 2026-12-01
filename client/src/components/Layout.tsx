import { useEffect } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `inline-block py-2 font-semibold underline underline-offset-4 ${isActive ? 'text-brand' : ''}`;

export default function Layout() {
  const { itemCount } = useCart();
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-20 focus:rounded focus:bg-white focus:px-3 focus:py-2"
      >
        Skip to content
      </a>

      <header className="border-b border-ink/40">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <NavLink to="/" className="text-2xl font-bold">
            <span aria-hidden="true">🍜 </span>foodie
          </NavLink>
          <nav aria-label="Main" className="flex gap-6 sm:gap-10">
            <NavLink to="/restaurants" className={linkClass}>Restaurants</NavLink>
            <NavLink to="/cart" className={linkClass}>
              Cart
              {itemCount > 0 && (
                <span> ({itemCount}<span className="sr-only"> items</span>)</span>
              )}
            </NavLink>
          </nav>
        </div>
      </header>

      <main id="main" className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:py-10">
        <Outlet />
      </main>
    </>
  );
}