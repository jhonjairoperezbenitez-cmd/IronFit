import { SlidersHorizontal, X } from 'lucide-react';

interface Filters {
  category: 'all' | 'ropa' | 'accesorios';
  sizes: string[];
}

interface FilterSidebarProps {
  filters: Filters;
  onFilterChange: (filters: Filters) => void;
  isOpen: boolean;
  onClose: () => void;
}

const ALL_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Talla Única'];

export default function FilterSidebar({ filters, onFilterChange, isOpen, onClose }: FilterSidebarProps) {
  const toggleSize = (size: string) => {
    const newSizes = filters.sizes.includes(size)
      ? filters.sizes.filter(s => s !== size)
      : [...filters.sizes, size];
    onFilterChange({ ...filters, sizes: newSizes });
  };

  const clearFilters = () => {
    onFilterChange({ category: 'all', sizes: [] });
  };

  const hasActiveFilters = filters.category !== 'all' || filters.sizes.length > 0;

  const content = (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-red-500" />
          <span className="text-white font-bold text-sm uppercase tracking-wider">Filtros</span>
        </div>
        <div className="flex items-center gap-2">
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="text-xs text-red-400 hover:text-red-300 font-medium transition-colors"
            >
              Limpiar
            </button>
          )}
          <button onClick={onClose} className="lg:hidden text-gray-400 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Category filter */}
      <div className="mb-6">
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Categoría</h3>
        <div className="space-y-2">
          {([
            { value: 'all', label: 'Todos los productos' },
            { value: 'ropa', label: 'Ropa deportiva' },
            { value: 'accesorios', label: 'Accesorios' },
          ] as const).map(({ value, label }) => (
            <button
              key={value}
              onClick={() => onFilterChange({ ...filters, category: value })}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                filters.category === value
                  ? 'bg-red-600 text-white'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-white/10 mb-6" />

      {/* Size filter */}
      <div>
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Talla</h3>
        <div className="grid grid-cols-3 gap-2">
          {ALL_SIZES.map(size => (
            <button
              key={size}
              onClick={() => toggleSize(size)}
              className={`py-2 text-xs font-bold rounded-lg border transition-all ${
                filters.sizes.includes(size)
                  ? 'border-red-500 bg-red-500/20 text-red-400'
                  : 'border-gray-700 text-gray-500 hover:border-gray-500 hover:text-gray-300'
              } ${size === 'Talla Única' ? 'col-span-3' : ''}`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:block w-56 flex-shrink-0">
        <div className="sticky top-24 bg-gray-900/80 backdrop-blur rounded-2xl border border-white/5 p-5">
          {content}
        </div>
      </aside>

      {/* Mobile drawer */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
          <div className="relative ml-auto w-72 h-full bg-gray-900 border-l border-white/10 p-6 overflow-y-auto">
            {content}
          </div>
        </div>
      )}
    </>
  );
}
