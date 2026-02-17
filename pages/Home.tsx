
import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../store';
import ProductCard from '../components/ProductCard';
import { ArrowRight } from 'lucide-react';

const Home: React.FC = () => {
  const { products } = useStore();
  const featuredProducts = products.filter(p => p.isNew || p.isBestSeller).slice(0, 4);

  return (
    <div className="animate-fadeIn">
      {/* Hero Section */}
      <section className="relative h-[90vh] bg-gray-900 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=2000" 
          alt="Vibecheck Hero" 
          className="absolute inset-0 w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4">
          <span className="text-xs uppercase tracking-[0.5em] mb-4 opacity-80">Collection 2024</span>
          <h1 className="text-6xl md:text-8xl font-bold mb-6 luxury-serif">WEAR THE VIBE</h1>
          <p className="max-w-lg text-lg mb-10 opacity-90 font-light tracking-wide italic">
            Minimal aesthetics crafted for those who define the moment. High-fashion meets streetwear in its purest form.
          </p>
          <div className="flex space-x-4">
            <Link 
              to="/shop" 
              className="px-10 py-4 bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all duration-300"
            >
              Shop Collection
            </Link>
            <Link 
              to="/shop?category=New Arrivals" 
              className="px-10 py-4 border border-white text-white text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300"
            >
              Discover More
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Link to="/shop?category=Men" className="relative group overflow-hidden h-[600px]">
            <img 
              src="https://images.unsplash.com/photo-1550246140-5119ae4790b8?auto=format&fit=crop&q=80&w=800" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
              alt="Men's Wardrobe" 
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
            <div className="absolute bottom-12 left-12 text-white">
              <h2 className="text-4xl font-bold luxury-serif mb-2">Men's Wardrobe</h2>
              <span className="text-xs uppercase tracking-widest border-b border-white pb-1">Explore</span>
            </div>
          </Link>
          <Link to="/shop?category=Women" className="relative group overflow-hidden h-[600px]">
            <img 
              src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=800" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
              alt="Women's Collection" 
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
            <div className="absolute bottom-12 left-12 text-white">
              <h2 className="text-4xl font-bold luxury-serif mb-2">Women's Collection</h2>
              <span className="text-xs uppercase tracking-widest border-b border-white pb-1">Explore</span>
            </div>
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-gray-50 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-xs uppercase tracking-widest text-amber-600 mb-2 block font-bold">New Drops</span>
              <h2 className="text-4xl font-bold luxury-serif">The Vibe Essentials</h2>
            </div>
            <Link to="/shop" className="text-xs font-bold uppercase tracking-widest flex items-center hover:text-amber-600 transition-colors">
              View All <ArrowRight size={16} className="ml-2" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-black text-white p-16 md:p-24 flex flex-col items-center text-center relative overflow-hidden">
             <div className="absolute top-0 right-0 p-8 opacity-10">
                <span className="text-[12rem] font-bold luxury-serif leading-none">VIBE</span>
             </div>
             <h2 className="text-5xl md:text-6xl font-bold luxury-serif mb-6 relative z-10">Season Finale Sale</h2>
             <p className="text-xl font-light tracking-wide mb-10 opacity-80 relative z-10">Take up to 40% off on all winter collection essentials.</p>
             <Link 
              to="/shop" 
              className="px-12 py-5 bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-amber-600 hover:text-white transition-all duration-300 relative z-10"
             >
               Shop The Sale
             </Link>
          </div>
        </div>
      </section>

      {/* Social Preview */}
      <section className="py-24 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold luxury-serif mb-4">Follow the Vibe</h2>
          <p className="text-gray-500 mb-12 tracking-widest text-xs uppercase font-medium">#VibecheckStyle @Vibecheck_Official</p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="aspect-square bg-gray-100 overflow-hidden cursor-pointer group">
                <img 
                  src={`https://picsum.photos/seed/vibe${i}/400/400`} 
                  alt="Insta" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 grayscale group-hover:grayscale-0"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
