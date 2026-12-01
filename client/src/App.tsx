import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import { ButtonLink } from './components/Button';
import RestaurantsPage from './pages/RestaurantsPage';
import MenuPage from './pages/MenuPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import ConfirmationPage from './pages/ConfirmationPage';

function NotFound() {
  return (
    <>
      <h1 className="text-3xl font-bold text-brand">Page not found</h1>
      <ButtonLink to="/restaurants" className="mt-6">Back to restaurants</ButtonLink>
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Navigate to="/restaurants" replace />} />
        <Route path="restaurants" element={<RestaurantsPage />} />
        <Route path="restaurants/:id" element={<MenuPage />} />
        <Route path="cart" element={<CartPage />} />
        <Route path="checkout" element={<CheckoutPage />} />
        <Route path="order-confirmed" element={<ConfirmationPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}