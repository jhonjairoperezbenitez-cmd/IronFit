import { ShoppingCart, Dumbbell, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/CartContext';

interface HeaderProps {
  currentPage: 'home' | 'cart';
  onNavigate: (page: 'home' | 'cart') => void;
}

export default function Header({ currentPage, onNavigate }: HeaderProps) {
  const { itemCount } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-sm border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => { onNavigate('home'); setMenuOpen(false); }}
            className="flex items-center gap-2 group"
          >
            <div className="w-9 h-9 bg-red-600 rounded-lg flex items-center justify-center group-hover:bg-red-500 transition-colors">
              <Dumbbell className="w-5 h-5 text-white" />
            </div>
            <span className="text-white font-black text-xl tracking-tight">
              IRON<span className="text-red-500">FIT</span>
            </span>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => onNavigate('home')}
              className={`text-sm font-semibold tracking-wide uppercase transition-colors ${
                currentPage === 'home' ? 'text-red-500' : 'text-gray-300 hover:text-white'
              }`}
            >
              Tienda
            </button>
            <button
              onClick={() => onNavigate('home')}
              className="text-sm font-semibold tracking-wide uppercase text-gray-300 hover:text-white transition-colors"
            >
              Ropa
            </button>
            <button
              onClick={() => onNavigate('home')}
              className="text-sm font-semibold tracking-wide uppercase text-gray-300 hover:text-white transition-colors"
            >
              Accesorios
            </button>
          </nav>

          {/* Cart button */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => onNavigate('cart')}
              className="relative flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-4 py-2 rounded-lg font-semibold text-sm transition-all hover:scale-105 active:scale-95"
            >
              <ShoppingCart className="w-4 h-4" />
              <span className="hidden sm:inline">Carrito</span>
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-white text-black text-xs font-black w-5 h-5 rounded-full flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>

            {/* Mobile menu toggle */}
            <button
              className="md:hidden text-white"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-white/10 py-4 flex flex-col gap-3">
            <button
              onClick={() => { onNavigate('home'); setMenuOpen(false); }}
              className="text-sm font-semibold tracking-wide uppercase text-gray-300 hover:text-white transition-colors text-left"
            >
              Tienda
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
