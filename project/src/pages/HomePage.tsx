import { useState, useEffect, useMemo } from 'react';
import { Search, SlidersHorizontal, Zap, ChevronDown } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Product } from '../types';
import ProductCard from '../components/ProductCard';
import FilterSidebar from '../components/FilterSidebar';

interface Filters {
  category: 'all' | 'ropa' | 'accesorios';
  sizes: string[];
}

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState<Filters>({ category: 'all', sizes: [] });
  const [filterOpen, setFilterOpen] = useState(false);
  const [sortBy, setSortBy] = useState<'default' | 'price_asc' | 'price_desc'>('default');

  useEffect(() => {
    async function fetchProducts() {
      const { data, error } = await supabase.from('products').select('*').order('created_at');
      if (!error && data) setProducts(data as Product[]);
      setLoading(false);
    }
    fetchProducts();
  }, []);

  const filtered = useMemo(() => {
    let list = products;

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
    }

    if (filters.category !== 'all') {
      list = list.filter(p => p.category === filters.category);
    }

    if (filters.sizes.length > 0) {
      list = list.filter(p => p.sizes.some(s => filters.sizes.includes(s)));
    }

    if (sortBy === 'price_asc') list = [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price_desc') list = [...list].sort((a, b) => b.price - a.price);

    return list;
  }, [products, search, filters, sortBy]);

  return (
    <div className="min-h-screen bg-black pt-16">
      {/* Hero */}
      <div className="relative bg-gradient-to-br from-gray-950 via-black to-red-950/30 border-b border-white/5 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-red-900/20 via-transparent to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 relative">
          <div className="flex items-center gap-2 mb-4">
            <Zap className="w-4 h-4 text-red-500" fill="currentColor" />
            <span className="text-red-400 text-sm font-bold uppercase tracking-widest">Nueva colección 2026</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white leading-none mb-4 tracking-tight">
            ENTRENA<br />
            <span className="text-red-500">SIN LÍMITES</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-xl leading-relaxed">
            Ropa y accesorios de alto rendimiento para atletas que se toman en serio su entrenamiento.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and sort bar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              placeholder="Buscar productos..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full bg-gray-900 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-red-500/60 focus:ring-1 focus:ring-red-500/30 transition-all"
            />
          </div>

          <div className="flex gap-2">
            {/* Sort */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value as typeof sortBy)}
                className="appearance-none bg-gray-900 border border-white/10 rounded-xl px-4 py-3 pr-9 text-sm text-gray-300 focus:outline-none focus:border-red-500/60 cursor-pointer"
              >
                <option value="default">Ordenar por</option>
                <option value="price_asc">Precio: menor a mayor</option>
                <option value="price_desc">Precio: mayor a menor</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-500 pointer-events-none" />
            </div>

            {/* Mobile filter toggle */}
            <button
              onClick={() => setFilterOpen(true)}
              className="lg:hidden flex items-center gap-2 bg-gray-900 border border-white/10 rounded-xl px-4 py-3 text-sm text-gray-300 hover:border-red-500/40 hover:text-white transition-all"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filtros
            </button>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Sidebar */}
          <FilterSidebar
            filters={filters}
            onFilterChange={setFilters}
            isOpen={filterOpen}
            onClose={() => setFilterOpen(false)}
          />

          {/* Product grid */}
          <div className="flex-1 min-w-0">
            {/* Results count */}
            <div className="flex items-center justify-between mb-5">
              <p className="text-gray-500 text-sm">
                {loading ? 'Cargando...' : (
                  <><span className="text-white font-semibold">{filtered.length}</span> producto{filtered.length !== 1 ? 's' : ''}</>
                )}
              </p>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="bg-gray-900 rounded-2xl overflow-hidden border border-white/5 animate-pulse">
                    <div className="aspect-[4/3] bg-gray-800" />
                    <div className="p-4 space-y-3">
                      <div className="h-4 bg-gray-800 rounded w-3/4" />
                      <div className="h-3 bg-gray-800 rounded w-full" />
                      <div className="h-3 bg-gray-800 rounded w-2/3" />
                      <div className="h-8 bg-gray-800 rounded-xl mt-4" />
                    </div>
                  </div>
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <div className="w-16 h-16 bg-gray-900 rounded-full flex items-center justify-center mb-4">
                  <Search className="w-7 h-7 text-gray-600" />
                </div>
                <p className="text-white font-semibold text-lg mb-1">Sin resultados</p>
                <p className="text-gray-500 text-sm">Prueba con otros filtros o palabras clave</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {filtered.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
