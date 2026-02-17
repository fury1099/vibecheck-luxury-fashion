
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store';
import { CheckCircle, Info, Landmark, Hash, Wallet } from 'lucide-react';

const Checkout: React.FC = () => {
  const { cart, cartTotal, addOrder, clearCart, user } = useStore();
  const navigate = useNavigate();
  const [isOrdered, setIsOrdered] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: user?.email || '',
    streetAddress: '',
    city: '',
    zipCode: '',
    paymentMethod: 'Bank Transfer (SadaPay)',
    transactionId: ''
  });

  const isFormValid = () => {
    const basicInfo = formData.firstName && formData.lastName && formData.email && formData.streetAddress && formData.city && formData.zipCode;
    
    // For SadaPay and JazzCash, TID is strictly required
    if (formData.paymentMethod === 'Bank Transfer (SadaPay)' || formData.paymentMethod === 'JazzCash / EasyPaisa') {
      return !!(basicInfo && formData.transactionId.trim());
    }
    
    return !!basicInfo;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!isFormValid()) return;

    const payload: any = {
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      streetAddress: formData.streetAddress,
      city: formData.city,
      zipCode: formData.zipCode,
      productName: cart.map(item => `${item.name} (${item.selectedSize})`).join(', '),
      totalAmount: cartTotal,
      paymentMethod: formData.paymentMethod,
      transactionId: formData.transactionId,
      // Map TID to paymentDetails for Google Sheets as requested
      paymentDetails: formData.paymentMethod === 'Cash on Delivery' 
        ? 'Cash on Delivery' 
        : `TID: ${formData.transactionId}`
    };

    // Google Sheets Web App URL provided by user
    fetch('https://script.google.com/macros/s/AKfycbyWQ0WBCaga4MV-EeIRtxnoVwtySAkuvwHxbyEujIVCf4oPU9QmSBFmJu_u-bk_yk94/exec', {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload)
    });

    const newOrder = {
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      userId: user?.id || 'guest',
      items: [...cart],
      total: cartTotal,
      status: 'SUCCESS' as const,
      createdAt: new Date().toISOString(),
      billingDetails: {
        name: `${formData.firstName} ${formData.lastName}`,
        address: `${formData.streetAddress}, ${formData.city}, ${formData.zipCode}`,
        phone: '', 
        email: formData.email,
        paymentMethod: formData.paymentMethod === 'Cash on Delivery' 
          ? 'Cash on Delivery' 
          : `${formData.paymentMethod} (TID: ${formData.transactionId})`
      }
    };

    addOrder(newOrder);
    setIsOrdered(true);
    clearCart();

    setTimeout(() => {
      navigate('/account');
    }, 4000);
  };

  if (isOrdered) {
    return (
      <div className="max-w-xl mx-auto py-32 px-4 text-center animate-fadeIn">
        <div className="flex justify-center mb-8">
          <CheckCircle size={80} className="text-green-500" strokeWidth={1} />
        </div>
        <h1 className="text-4xl font-bold luxury-serif mb-4">ORDER SUCCESS</h1>
        <p className="text-gray-500 mb-8 font-medium">Thank You! Your order has been placed.</p>
        <p className="text-gray-400 mb-8 text-sm">Our team will verify your Transaction ID and process your shipment shortly.</p>
        <p className="text-xs uppercase tracking-widest text-gray-400">Redirecting to your account...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-16 animate-fadeIn">
      <h1 className="text-4xl font-bold luxury-serif mb-12">Checkout</h1>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div className="space-y-12">
          <section>
            <h2 className="text-xs font-bold uppercase tracking-widest mb-8 border-b border-gray-100 pb-2">1. Billing Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-gray-400">First Name</label>
                <input 
                  required
                  className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-black transition-colors bg-transparent"
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-gray-400">Last Name</label>
                <input 
                  required
                  className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-black transition-colors bg-transparent"
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                />
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-gray-400">Email Address</label>
                <input 
                  required
                  type="email"
                  className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-black transition-colors bg-transparent"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-gray-400">Street Address</label>
                <input 
                  required
                  className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-black transition-colors bg-transparent"
                  placeholder="Street name and house number"
                  value={formData.streetAddress}
                  onChange={(e) => setFormData({ ...formData, streetAddress: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-gray-400">City</label>
                <input 
                  required
                  className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-black transition-colors bg-transparent"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-gray-400">Zip Code</label>
                <input 
                  required
                  className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-black transition-colors bg-transparent"
                  value={formData.zipCode}
                  onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                />
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xs font-bold uppercase tracking-widest mb-8 border-b border-gray-100 pb-2">2. Payment Method</h2>
            <div className="space-y-4">
              {['Bank Transfer (SadaPay)', 'JazzCash / EasyPaisa', 'Cash on Delivery'].map(method => (
                <div key={method} className="space-y-4">
                  <label className={`flex items-center justify-between p-4 border cursor-pointer transition-all ${formData.paymentMethod === method ? 'border-black bg-gray-50' : 'border-gray-100 hover:border-gray-300'}`}>
                    <div className="flex items-center">
                      <input 
                        type="radio" 
                        name="payment" 
                        className="accent-black mr-4" 
                        checked={formData.paymentMethod === method}
                        onChange={() => setFormData({ ...formData, paymentMethod: method, transactionId: '' })}
                      />
                      <span className="text-sm font-medium">{method}</span>
                    </div>
                  </label>

                  {/* SadaPay Details */}
                  {formData.paymentMethod === 'Bank Transfer (SadaPay)' && method === 'Bank Transfer (SadaPay)' && (
                    <div className="p-6 border border-gray-100 bg-white space-y-6 animate-fadeIn">
                      <div className="flex items-center space-x-2 text-[10px] font-bold uppercase tracking-widest text-amber-600 border-b border-gray-50 pb-2 mb-4">
                        <Landmark size={14} />
                        <span>SadaPay Account Details</span>
                      </div>
                      <div className="space-y-3 text-sm">
                        <div className="flex justify-between border-b border-gray-50 pb-2">
                          <span className="text-gray-400">Name</span>
                          <span className="font-bold uppercase tracking-tight">Muhammad Farrukh</span>
                        </div>
                        <div className="flex justify-between border-b border-gray-50 pb-2">
                          <span className="text-gray-400">Account</span>
                          <span className="font-bold tracking-widest">03135304146</span>
                        </div>
                        <div className="flex flex-col space-y-1">
                          <span className="text-gray-400 text-[10px] uppercase font-bold tracking-widest">IBAN</span>
                          <span className="font-mono text-xs font-bold tracking-tighter break-all">PK22 SADA 0000 0031 3530 4146</span>
                        </div>
                      </div>
                      <div className="pt-4 space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-gray-400 flex items-center">
                          <Hash size={12} className="mr-1" /> Transaction ID (TID)
                        </label>
                        <input 
                          required
                          className="w-full border-b border-gray-200 py-2 focus:outline-none focus:border-black transition-colors bg-transparent text-sm"
                          placeholder="Required for Bank Transfer"
                          value={formData.transactionId}
                          onChange={(e) => setFormData({ ...formData, transactionId: e.target.value })}
                        />
                        <p className="text-[9px] text-gray-400 italic">Enter the TID from your banking app receipt.</p>
                      </div>
                    </div>
                  )}
                  
                  {/* JazzCash / EasyPaisa Details */}
                  {formData.paymentMethod === 'JazzCash / EasyPaisa' && method === 'JazzCash / EasyPaisa' && (
                    <div className="p-6 border border-gray-100 bg-white space-y-6 animate-fadeIn">
                      <div className="flex items-center space-x-2 text-[10px] font-bold uppercase tracking-widest text-amber-600 border-b border-gray-50 pb-2 mb-4">
                        <Wallet size={14} />
                        <span>Mobile Wallet Details</span>
                      </div>
                      <div className="p-4 bg-amber-50 border border-amber-100 rounded-sm">
                        <div className="flex items-start space-x-3">
                          <Info size={16} className="text-amber-600 mt-0.5" />
                          <div className="text-xs text-amber-800 space-y-1">
                            <p>Transfer the total amount to:</p>
                            <p className="font-bold">Muhammad Farrukh</p>
                            <p className="font-bold">03135304146</p>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-gray-400 flex items-center">
                          <Hash size={12} className="mr-1" /> Transaction ID (TID)
                        </label>
                        <input 
                          required
                          className="w-full border-b border-gray-200 py-2 focus:outline-none focus:border-black transition-colors bg-transparent text-sm"
                          placeholder="Required for JazzCash/EasyPaisa"
                          value={formData.transactionId}
                          onChange={(e) => setFormData({ ...formData, transactionId: e.target.value })}
                        />
                        <p className="text-[9px] text-gray-400 italic">Enter the 11 or 12 digit TID from the SMS or app receipt.</p>
                      </div>
                    </div>
                  )}

                  {method === 'Cash on Delivery' && formData.paymentMethod === 'Cash on Delivery' && (
                    <div className="p-4 bg-gray-50 border border-gray-100 rounded-sm animate-fadeIn">
                      <p className="text-xs text-gray-500 italic">Simple. Pay with cash upon delivery of your Vibecheck pieces.</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="lg:sticky lg:top-24 h-fit">
          <div className="bg-gray-50 p-10 shadow-sm border border-gray-100">
            <h2 className="text-xs font-bold uppercase tracking-widest mb-8 border-b border-gray-200 pb-2">Your Order</h2>
            <div className="space-y-6 mb-8 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
              {cart.map(item => (
                <div key={`${item.id}-${item.selectedSize}`} className="flex justify-between text-sm">
                  <div className="flex-grow">
                    <p className="font-bold">{item.name} <span className="text-gray-400 ml-2">x {item.quantity}</span></p>
                    <p className="text-[10px] uppercase text-gray-400">Size: {item.selectedSize}</p>
                  </div>
                  <p className="font-semibold">${item.price * item.quantity}</p>
                </div>
              ))}
            </div>
            <div className="space-y-4 border-t border-gray-200 pt-6 mb-8">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Shipping</span>
                <span className="text-green-600 uppercase font-bold text-[10px] tracking-widest">Free</span>
              </div>
              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span>${cartTotal}</span>
              </div>
            </div>
            <button 
              type="submit"
              disabled={!isFormValid()}
              className={`w-full py-5 text-xs font-bold uppercase tracking-[0.2em] transition-all shadow-lg ${isFormValid() ? 'bg-black text-white hover:bg-amber-600 cursor-pointer translate-y-0 active:translate-y-1' : 'bg-gray-200 text-gray-400 cursor-not-allowed opacity-50'}`}
            >
              {formData.paymentMethod === 'Cash on Delivery' ? 'Place Order' : (formData.transactionId.trim() ? 'Place Order' : 'Enter Transaction ID')}
            </button>
            <p className="mt-6 text-[10px] text-gray-400 text-center leading-relaxed">
              By placing an order, you agree to our <span className="underline">Terms</span>. Your transaction is verified via TID for security.
            </p>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Checkout;
