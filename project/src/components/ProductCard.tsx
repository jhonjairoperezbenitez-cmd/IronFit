import { ShoppingCart, Plus } from 'lucide-react';
import { useState } from 'react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState('');
  const [added, setAdded] = useState(false);
  const [showSizes, setShowSizes] = useState(false);

  const handleAddToCart = () => {
    if (product.sizes.length > 1 && !selectedSize) {
      setShowSizes(true);
      return;
    }
    const size = selectedSize || product.sizes[0] || 'Talla Única';
    addItem(product, size);
    setAdded(true);
    setShowSizes(false);
    setTimeout(() => setAdded(false), 1500);
  };

  const handleSizeSelect = (size: string) => {
    setSelectedSize(size);
    addItem(product, size);
    setAdded(true);
    setShowSizes(false);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="group bg-gray-900 rounded-2xl overflow-hidden border border-white/5 hover:border-red-500/40 transition-all duration-300 hover:shadow-2xl hover:shadow-red-900/20 hover:-translate-y-1">
      {/* Image */}
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={product.image_url}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute top-3 left-3">
          <span className={`text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
            product.category === 'ropa'
              ? 'bg-red-600 text-white'
              : 'bg-gray-700 text-gray-200'
          }`}>
            {product.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-white font-bold text-base leading-tight mb-1 group-hover:text-red-400 transition-colors">
          {product.name}
        </h3>
        <p className="text-gray-400 text-xs leading-relaxed mb-3 line-clamp-2">
          {product.description}
        </p>

        {/* Price */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-2xl font-black text-white">
            €{product.price.toFixed(2)}
          </span>
          <span className="text-xs text-gray-500">Stock: {product.stock}</span>
        </div>

        {/* Size selector popup */}
        {showSizes && (
          <div className="mb-3">
            <p className="text-xs text-gray-400 mb-2 font-medium">Selecciona tu talla:</p>
            <div className="flex flex-wrap gap-1.5">
              {product.sizes.map(size => (
                <button
                  key={size}
                  onClick={() => handleSizeSelect(size)}
                  className="px-2.5 py-1 text-xs font-bold border border-gray-600 text-gray-300 hover:border-red-500 hover:text-white hover:bg-red-500/20 rounded-md transition-all"
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Sizes preview */}
        {!showSizes && product.sizes.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {product.sizes.slice(0, 5).map(size => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`px-2 py-0.5 text-xs font-semibold rounded border transition-all ${
                  selectedSize === size
                    ? 'border-red-500 bg-red-500/20 text-red-400'
                    : 'border-gray-700 text-gray-500 hover:border-gray-500 hover:text-gray-300'
                }`}
              >
                {size}
              </button>
            ))}
            {product.sizes.length > 5 && (
              <span className="px-2 py-0.5 text-xs text-gray-600">+{product.sizes.length - 5}</span>
            )}
          </div>
        )}

        {/* Add to cart button */}
        <button
          onClick={handleAddToCart}
          disabled={added}
          className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl font-bold text-sm transition-all duration-200 ${
            added
              ? 'bg-green-600 text-white scale-95'
              : 'bg-red-600 hover:bg-red-500 text-white hover:shadow-lg hover:shadow-red-900/40 active:scale-95'
          }`}
        >
          {added ? (
            <>
              <span>Añadido!</span>
            </>
          ) : (
            <>
              <ShoppingCart className="w-4 h-4" />
              <span>Añadir al carrito</span>
              <Plus className="w-3.5 h-3.5" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
