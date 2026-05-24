import { useState } from 'react';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import CartPage from './pages/CartPage';

type Page = 'home' | 'cart';

function AppContent() {
  const [page, setPage] = useState<Page>('home');

  return (
    <div className="bg-black min-h-screen">
      <Header currentPage={page} onNavigate={setPage} />
      {page === 'home' ? (
        <HomePage />
      ) : (
        <CartPage onNavigate={setPage} />
      )}
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}
