
import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useStore } from '../store';
import ProductCard from '../components/ProductCard';
import { Filter, ChevronDown } from 'lucide-react';

const Shop: React.FC = () => {
  const { products } = useStore();
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  
  const [categoryFilter, setCategoryFilter] = useState(initialCategory);
  const [sortBy, setSortBy] = useState('newest');

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (categoryFilter !== 'All') {
      if (categoryFilter === 'New Arrivals') {
        result = result.filter(p => p.isNew);
      } else if (categoryFilter === 'Best Sellers') {
        result = result.filter(p => p.isBestSeller);
      } else {
        result = result.filter(p => p.category === categoryFilter);
      }
    }

    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [products, categoryFilter, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <header className="mb-12">
        <h1 className="text-5xl font-bold luxury-serif mb-4">Shop the Vibe</h1>
        <p className="text-gray-500 tracking-wide">Crafting the future of minimalism, one piece at a time.</p>
      </header>

      {/* Filter Bar */}
      <div className="flex flex-col md:flex-row justify-between items-center py-6 border-y border-gray-100 mb-12 gap-4">
        <div className="flex flex-wrap items-center gap-6 text-xs font-bold uppercase tracking-widest">
          {['All', 'Men', 'Women', 'New Arrivals', 'Best Sellers'].map(cat => (
            <button 
              key={cat} 
              onClick={() => setCategoryFilter(cat)}
              className={`${categoryFilter === cat ? 'text-black underline underline-offset-8' : 'text-gray-400'} hover:text-black transition-all`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-gray-400">
            <Filter size={14} />
            <span>Sort by:</span>
          </div>
          <select 
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="text-xs font-bold uppercase tracking-widest bg-transparent border-none focus:ring-0 cursor-pointer"
          >
            <option value="newest">Newest First</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <div className="col-span-full py-24 text-center">
            <p className="text-gray-400 luxury-serif italic text-2xl">No products found for this selection.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Shop;
