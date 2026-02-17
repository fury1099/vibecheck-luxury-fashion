
import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useStore } from '../store';
import { ShoppingBag, ChevronRight, Sparkles, Check, AlertCircle } from 'lucide-react';
import { getVibeInsight } from '../services/geminiService';
import ProductCard from '../components/ProductCard';

const ProductDetail: React.FC = () => {
  const { id } = useParams();
  const { products, addToCart } = useStore();
  const product = products.find(p => p.id === id);

  const [mainImage, setMainImage] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [vibeInsight, setVibeInsight] = useState<string | null>(null);
  const [loadingInsight, setLoadingInsight] = useState(false);
  const [addedNotify, setAddedNotify] = useState(false);

  useEffect(() => {
    if (product) {
      setMainImage(product.images[0]);
      window.scrollTo(0, 0); // Ensure scroll to top on product change
    }
  }, [product]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return products
      .filter(p => p.category === product.category && p.id !== product.id)
      .slice(0, 4);
  }, [product, products]);

  const handleAddToCart = () => {
    if (!product || !selectedSize) return;
    addToCart(product, selectedSize);
    setAddedNotify(true);
    setTimeout(() => setAddedNotify(false), 2000);
  };

  const loadVibeInsight = async () => {
    if (!product) return;
    setLoadingInsight(true);
    const insight = await getVibeInsight(product.name, product.description);
    setVibeInsight(insight);
    setLoadingInsight(false);
  };

  if (!product) return <div className="py-24 text-center">Product not found.</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 animate-fadeIn">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
        {/* Gallery */}
        <div className="space-y-4">
          <div className="aspect-[3/4] overflow-hidden bg-gray-100 shadow-sm">
            <img src={mainImage} alt={product.name} className="w-full h-full object-cover transition-opacity duration-500" />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {product.images.map((img, i) => (
              <button 
                key={i} 
                onClick={() => setMainImage(img)}
                className={`aspect-square border-2 transition-all ${mainImage === img ? 'border-black' : 'border-transparent opacity-60 hover:opacity-100'}`}
              >
                <img src={img} alt={`${product.name} ${i}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Details */}
        <div className="flex flex-col">
          <div className="mb-8">
            <div className="flex justify-between items-start">
              <h1 className="text-4xl font-bold luxury-serif mb-2">{product.name}</h1>
              {product.stock <= 5 && (
                <span className="flex items-center text-[10px] font-bold uppercase tracking-widest text-amber-600 bg-amber-50 px-3 py-1">
                  <AlertCircle size={10} className="mr-1" /> Only {product.stock} left
                </span>
              )}
            </div>
            <p className="text-2xl font-light tracking-tighter">${product.price}</p>
          </div>

          <p className="text-gray-600 leading-relaxed mb-8">
            {product.description}
          </p>

          <div className="mb-8">
            <h3 className="text-xs font-bold uppercase tracking-widest mb-4 flex justify-between">
              Select Size
              <span className="text-gray-400 font-normal lowercase tracking-normal">Size Guide</span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map(size => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`w-12 h-12 flex items-center justify-center text-xs border transition-all ${selectedSize === size ? 'bg-black text-white border-black' : 'border-gray-200 hover:border-black'}`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="flex space-x-4 mb-12">
            <button 
              onClick={handleAddToCart}
              disabled={!selectedSize}
              className={`flex-grow py-5 text-xs font-bold uppercase tracking-[0.2em] flex items-center justify-center space-x-2 transition-all ${selectedSize ? 'bg-black text-white hover:bg-amber-600' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
            >
              {addedNotify ? <Check size={18} /> : <ShoppingBag size={18} />}
              <span>{addedNotify ? 'Added To Bag' : 'Add to Bag'}</span>
            </button>
          </div>

          {/* Vibe Assistant */}
          <div className="bg-white p-8 border border-gray-100 shadow-sm mb-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-2 opacity-5">
              <Sparkles size={100} />
            </div>
            <div className="flex items-center justify-between mb-4 relative z-10">
              <h4 className="text-xs font-bold uppercase tracking-widest flex items-center text-amber-600">
                <Sparkles size={14} className="mr-2" /> Vibe Assistant
              </h4>
              <button 
                onClick={loadVibeInsight}
                disabled={loadingInsight}
                className="text-[10px] font-bold uppercase tracking-widest underline underline-offset-4 hover:text-black transition-all disabled:opacity-50"
              >
                {loadingInsight ? 'Consulting...' : (vibeInsight ? 'Refresh Vibe' : 'Get The Vibe Insight')}
              </button>
            </div>
            <div className="relative z-10">
              {vibeInsight ? (
                <p className="text-sm italic text-gray-700 leading-relaxed font-light">"{vibeInsight}"</p>
              ) : (
                <p className="text-xs text-gray-400 italic font-light">Curious how this fits your aesthetic? Let our AI luxury consultant decide if this matches your vibe.</p>
              )}
            </div>
          </div>

          <div className="border-t border-gray-100 pt-8 space-y-6">
            <details className="group">
              <summary className="list-none flex justify-between items-center cursor-pointer text-xs font-bold uppercase tracking-widest">
                Sustainability & Ethics <ChevronRight size={14} className="group-open:rotate-90 transition-transform" />
              </summary>
              <p className="mt-4 text-sm text-gray-500 leading-relaxed font-light">
                Produced in small batches to reduce waste. We use 100% organic cotton and recycled packaging materials. Ethical labor practices are at the heart of Vibecheck.
              </p>
            </details>
            <details className="group">
              <summary className="list-none flex justify-between items-center cursor-pointer text-xs font-bold uppercase tracking-widest">
                Shipping & Returns <ChevronRight size={14} className="group-open:rotate-90 transition-transform" />
              </summary>
              <p className="mt-4 text-sm text-gray-500 leading-relaxed font-light">
                Free worldwide shipping on orders over $300. 14-day hassle-free return window for all items in original condition.
              </p>
            </details>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="pt-24 border-t border-gray-100">
          <h2 className="text-3xl font-bold luxury-serif mb-12 text-center">You May Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {relatedProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetail;
