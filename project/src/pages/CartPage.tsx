import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft, CreditCard, Lock } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { supabase } from '../lib/supabase';

interface CartPageProps {
  onNavigate: (page: 'home' | 'cart') => void;
}

export default function CartPage({ onNavigate }: CartPageProps) {
  const { items, removeItem, updateQuantity, total, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleCheckout = async () => {
    setLoading(true);
    setError('');
    try {
      const { data: { session } } = await supabase.auth.getSession();
      const token = session?.access_token ?? import.meta.env.VITE_SUPABASE_ANON_KEY;

      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/create-checkout`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
          body: JSON.stringify({
            items: items.map(i => ({
              name: `${i.product.name} (${i.size})`,
              price: i.product.price,
              quantity: i.quantity,
              image: i.product.image_url,
            })),
          }),
        }
      );

      const data = await response.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        setError(data.error || 'Error al crear la sesión de pago.');
      }
    } catch {
      setError('Error de conexión. Inténtalo de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-black pt-16 flex flex-col items-center justify-center px-4">
        <div className="w-20 h-20 bg-gray-900 rounded-full flex items-center justify-center mb-6">
          <ShoppingBag className="w-9 h-9 text-gray-600" />
        </div>
        <h2 className="text-white font-black text-2xl mb-2">Tu carrito está vacío</h2>
        <p className="text-gray-500 text-sm mb-8 text-center">Añade productos para comenzar tu pedido</p>
        <button
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-6 py-3 rounded-xl font-bold transition-all hover:scale-105"
        >
          <ArrowLeft className="w-4 h-4" />
          Ver productos
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black pt-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => onNavigate('home')}
            className="text-gray-500 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-white font-black text-2xl">Tu carrito</h1>
            <p className="text-gray-500 text-sm">{items.reduce((s, i) => s + i.quantity, 0)} artículo(s)</p>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Items list */}
          <div className="flex-1 space-y-4">
            {items.map(item => (
              <div
                key={`${item.product.id}-${item.size}`}
                className="bg-gray-900 rounded-2xl border border-white/5 p-4 flex gap-4 hover:border-white/10 transition-colors"
              >
                <img
                  src={item.product.image_url}
                  alt={item.product.name}
                  className="w-24 h-24 object-cover rounded-xl flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <h3 className="text-white font-bold text-sm leading-tight">{item.product.name}</h3>
                      <span className="text-xs text-gray-500 mt-0.5 block">Talla: <span className="text-gray-300">{item.size}</span></span>
                    </div>
                    <button
                      onClick={() => removeItem(item.product.id, item.size)}
                      className="text-gray-600 hover:text-red-500 transition-colors flex-shrink-0 mt-0.5"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    {/* Quantity controls */}
                    <div className="flex items-center gap-1 bg-black rounded-lg border border-white/10">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.size, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-white font-bold text-sm w-6 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.size, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <span className="text-white font-black text-lg">
                      €{(item.product.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order summary */}
          <div className="lg:w-80 flex-shrink-0">
            <div className="bg-gray-900 rounded-2xl border border-white/5 p-6 sticky top-24">
              <h2 className="text-white font-black text-lg mb-5">Resumen del pedido</h2>

              <div className="space-y-3 mb-5">
                {items.map(item => (
                  <div key={`${item.product.id}-${item.size}`} className="flex justify-between text-sm">
                    <span className="text-gray-400 truncate pr-2">
                      {item.product.name} x{item.quantity}
                    </span>
                    <span className="text-gray-300 flex-shrink-0">
                      €{(item.product.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-white/10 pt-4 mb-5">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-sm">Subtotal</span>
                  <span className="text-gray-300 text-sm">€{total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-gray-400 text-sm">Envío</span>
                  <span className="text-green-400 text-sm font-semibold">Gratis</span>
                </div>
                <div className="flex justify-between items-center mt-3 pt-3 border-t border-white/10">
                  <span className="text-white font-black">Total</span>
                  <span className="text-white font-black text-xl">€{total.toFixed(2)}</span>
                </div>
              </div>

              {error && (
                <div className="mb-4 bg-red-900/30 border border-red-500/30 rounded-xl p-3 text-sm text-red-400">
                  {error}
                </div>
              )}

              <button
                onClick={handleCheckout}
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-500 disabled:bg-gray-700 disabled:cursor-not-allowed text-white py-3.5 rounded-xl font-black text-sm transition-all hover:shadow-lg hover:shadow-red-900/40 hover:scale-[1.02] active:scale-95"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Procesando...
                  </span>
                ) : (
                  <>
                    <CreditCard className="w-4 h-4" />
                    Proceder al pago
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-1.5 mt-3">
                <Lock className="w-3 h-3 text-gray-600" />
                <span className="text-xs text-gray-600">Pago seguro con Stripe</span>
              </div>

              <button
                onClick={() => onNavigate('home')}
                className="w-full mt-3 text-center text-sm text-gray-500 hover:text-gray-300 transition-colors py-2"
              >
                Seguir comprando
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
