
import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { Plus } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="group relative">
      <Link to={`/product/${product.id}`} className="block overflow-hidden bg-gray-100 aspect-[3/4]">
        <img 
          src={product.images[0]} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {product.isNew && (
          <span className="absolute top-4 left-4 bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-widest">
            New
          </span>
        )}
      </Link>
      
      <div className="mt-4 flex justify-between items-start">
        <div>
          <h3 className="text-sm font-medium text-gray-900 group-hover:text-amber-700 transition-colors">
            <Link to={`/product/${product.id}`}>{product.name}</Link>
          </h3>
          <p className="mt-1 text-sm text-gray-500 luxury-serif italic">{product.category}</p>
        </div>
        <p className="text-sm font-semibold tracking-tighter">${product.price}</p>
      </div>

      <button 
        className="absolute bottom-20 right-4 p-2 bg-white rounded-full shadow-lg opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-black hover:text-white"
        onClick={(e) => {
          e.preventDefault();
          // Simplified quick add logic
          window.location.hash = `#/product/${product.id}`;
        }}
      >
        <Plus size={18} />
      </button>
    </div>
  );
};

export default ProductCard;
