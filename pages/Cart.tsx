
import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../store';
import { Trash2, Plus, Minus, ArrowLeft } from 'lucide-react';

const Cart: React.FC = () => {
  const { cart, updateQuantity, removeFromCart, cartTotal } = useStore();

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center">
        <h2 className="text-4xl font-bold luxury-serif mb-6">Your bag is empty</h2>
        <p className="text-gray-500 mb-10">You haven't added any vibes yet.</p>
        <Link 
          to="/shop" 
          className="px-10 py-4 bg-black text-white text-xs font-bold uppercase tracking-widest hover:bg-amber-600 transition-all"
        >
          Explore Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <h1 className="text-5xl font-bold luxury-serif mb-12">Shopping Bag</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        {/* Item List */}
        <div className="lg:col-span-2 space-y-8">
          {cart.map(item => (
            <div key={`${item.id}-${item.selectedSize}`} className="flex items-center space-x-6 pb-8 border-b border-gray-100">
              <div className="w-32 aspect-[3/4] bg-gray-100 overflow-hidden">
                <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-grow">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-bold">{item.name}</h3>
                  <p className="font-semibold">${item.price * item.quantity}</p>
                </div>
                <p className="text-sm text-gray-500 luxury-serif italic mb-4">Size: {item.selectedSize}</p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center border border-gray-200">
                    <button 
                      onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity - 1)}
                      className="p-2 hover:bg-gray-50 transition-colors"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="px-4 text-xs font-bold">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity + 1)}
                      className="p-2 hover:bg-gray-50 transition-colors"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.id, item.selectedSize)}
                    className="text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}

          <Link to="/shop" className="inline-flex items-center text-xs font-bold uppercase tracking-widest hover:text-amber-600 transition-colors">
            <ArrowLeft size={16} className="mr-2" /> Continue Shopping
          </Link>
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="bg-gray-50 p-10">
            <h2 className="text-xs font-bold uppercase tracking-[0.3em] mb-8 border-b border-gray-200 pb-4">Order Summary</h2>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Subtotal</span>
                <span>${cartTotal}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Shipping</span>
                <span className="text-green-600 uppercase font-bold text-xs tracking-widest">Calculated at next step</span>
              </div>
            </div>
            <div className="border-t border-gray-200 pt-6 mb-10">
              <div className="flex justify-between items-end">
                <span className="text-sm font-bold uppercase tracking-widest">Total</span>
                <span className="text-2xl font-bold">${cartTotal}</span>
              </div>
            </div>
            <Link 
              to="/checkout" 
              className="block w-full text-center py-5 bg-black text-white text-xs font-bold uppercase tracking-[0.2em] hover:bg-amber-600 transition-all"
            >
              Secure Checkout
            </Link>
            <div className="mt-6 flex flex-col items-center space-y-4">
              <p className="text-[10px] text-gray-400 uppercase tracking-widest">Accepted Payments</p>
              <div className="flex space-x-4 opacity-30 grayscale">
                <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" className="h-4" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" className="h-6" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" className="h-4" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
