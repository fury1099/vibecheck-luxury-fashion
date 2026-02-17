
import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Twitter, Facebook } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-1">
          <h3 className="text-xl font-bold tracking-widest luxury-serif mb-6">VIBECHECK</h3>
          <p className="text-gray-500 text-sm leading-relaxed mb-6">
            Redefining modern luxury through minimal aesthetics and premium craftsmanship. Wear the vibe, be the vibe.
          </p>
          <div className="flex space-x-4">
            <Instagram size={20} className="text-gray-400 hover:text-black cursor-pointer transition-colors" />
            <Twitter size={20} className="text-gray-400 hover:text-black cursor-pointer transition-colors" />
            <Facebook size={20} className="text-gray-400 hover:text-black cursor-pointer transition-colors" />
          </div>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest mb-6">Collections</h4>
          <ul className="space-y-4 text-sm text-gray-500">
            <li><Link to="/shop?category=Men" className="hover:text-black transition-colors">Men's Wardrobe</Link></li>
            <li><Link to="/shop?category=Women" className="hover:text-black transition-colors">Women's Collection</Link></li>
            <li><Link to="/shop?category=New Arrivals" className="hover:text-black transition-colors">New Arrivals</Link></li>
            <li><Link to="/shop?category=Best Sellers" className="hover:text-black transition-colors">Best Sellers</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest mb-6">Customer Care</h4>
          <ul className="space-y-4 text-sm text-gray-500">
            <li><Link to="/" className="hover:text-black transition-colors">Shipping & Returns</Link></li>
            <li><Link to="/" className="hover:text-black transition-colors">Size Guide</Link></li>
            <li><Link to="/" className="hover:text-black transition-colors">Contact Us</Link></li>
            <li><Link to="/" className="hover:text-black transition-colors">FAQ</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest mb-6">Join the Vibe</h4>
          <p className="text-sm text-gray-500 mb-6">Subscribe to receive updates on new drops and exclusive offers.</p>
          <form className="flex">
            <input 
              type="email" 
              placeholder="Email address" 
              className="bg-transparent border-b border-gray-200 py-2 text-sm focus:outline-none focus:border-black flex-grow"
            />
            <button className="border-b border-gray-200 py-2 text-xs font-bold uppercase tracking-widest hover:border-black transition-all">
              Join
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-gray-50 pt-8 flex flex-col md:flex-row justify-between items-center text-[10px] text-gray-400 uppercase tracking-widest">
        <p>&copy; 2024 Vibecheck. All Rights Reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <Link to="/">Privacy Policy</Link>
          <Link to="/">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
