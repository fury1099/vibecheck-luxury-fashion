
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, User, Search, Menu, X } from 'lucide-react';
import { useStore } from '../store';

const Navbar: React.FC = () => {
  const { cart, user } = useStore();
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-900">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Navigation Links - Desktop */}
          <div className="hidden md:flex items-center space-x-8 text-sm font-medium tracking-widest uppercase">
            <Link to="/shop?category=Men" className="hover:text-amber-600 transition-colors">Men</Link>
            <Link to="/shop?category=Women" className="hover:text-amber-600 transition-colors">Women</Link>
            <Link to="/shop?category=New Arrivals" className="hover:text-amber-600 transition-colors">New Arrivals</Link>
          </div>

          {/* Logo */}
          <Link to="/" className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center">
            <span className="text-3xl font-bold tracking-[0.2em] luxury-serif">VIBECHECK</span>
            <span className="text-[10px] tracking-[0.4em] text-gray-400 -mt-1 uppercase">Wear the Vibe</span>
          </Link>

          {/* Right Icons */}
          <div className="flex items-center space-x-6">
            <button className="hidden sm:block hover:text-amber-600 transition-colors">
              <Search size={20} strokeWidth={1.5} />
            </button>
            <Link to="/account" className="hover:text-amber-600 transition-colors">
              <User size={20} strokeWidth={1.5} />
            </Link>
            <Link to="/cart" className="relative hover:text-amber-600 transition-colors">
              <ShoppingBag size={20} strokeWidth={1.5} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 px-4 py-6 space-y-4 animate-fadeIn">
          <Link to="/shop?category=Men" className="block text-lg font-medium" onClick={() => setIsOpen(false)}>Men</Link>
          <Link to="/shop?category=Women" className="block text-lg font-medium" onClick={() => setIsOpen(false)}>Women</Link>
          <Link to="/shop?category=New Arrivals" className="block text-lg font-medium" onClick={() => setIsOpen(false)}>New Arrivals</Link>
          <hr className="border-gray-100" />
          <Link to="/account" className="block text-lg font-medium" onClick={() => setIsOpen(false)}>Account</Link>
          <Link to="/admin" className="block text-sm text-gray-400 font-medium" onClick={() => setIsOpen(false)}>Admin Console</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
