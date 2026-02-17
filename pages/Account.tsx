
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../store';
import { Package, User as UserIcon, LogOut, ChevronRight, Settings, MapPin, CreditCard, Trash2, X, Eye } from 'lucide-react';
import { Order } from '../types';

const Account: React.FC = () => {
  const { user, setUser, orders } = useStore();
  const [activeView, setActiveView] = useState<'orders' | 'profile' | 'settings'>('orders');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const handleLogout = () => {
    setUser(null);
  };

  const handleMockLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setUser({ id: 'u1', name: 'James Vibe', email: 'james@vibecheck.com' });
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'SUCCESS':
        return 'bg-green-100 text-green-700 border border-green-200';
      case 'Pending':
        return 'bg-amber-100 text-amber-700 border border-amber-200';
      default:
        return 'bg-gray-100 text-gray-700 border border-gray-200';
    }
  };

  if (!user) {
    return (
      <div className="max-w-md mx-auto py-32 px-4 animate-fadeIn">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold luxury-serif mb-4">Welcome Back</h1>
          <p className="text-gray-500 uppercase text-[10px] tracking-[0.3em]">Sign in to your account</p>
        </div>
        <form onSubmit={handleMockLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-gray-400">Email Address</label>
            <input required type="email" placeholder="james@vibecheck.com" className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-black transition-colors bg-transparent" />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-gray-400">Password</label>
            <input required type="password" placeholder="********" className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-black transition-colors bg-transparent" />
          </div>
          <button type="submit" className="w-full py-4 bg-black text-white text-xs font-bold uppercase tracking-widest hover:bg-amber-600 transition-all">
            Sign In
          </button>
        </form>
        <div className="mt-8 text-center">
          <button className="text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-black">
            Don't have an account? <span className="underline">Create One</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-16 animate-fadeIn">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <div>
          <h1 className="text-5xl font-bold luxury-serif">My Account</h1>
          <p className="text-gray-400 tracking-widest text-xs uppercase mt-2">Welcome back, {user.name}</p>
        </div>
        <div className="flex space-x-4">
          <Link to="/admin" className="px-6 py-2 border border-gray-200 text-xs font-bold uppercase tracking-widest hover:border-black transition-all">Admin Console</Link>
          <button onClick={handleLogout} className="flex items-center px-6 py-2 bg-gray-100 text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all">
            <LogOut size={14} className="mr-2" /> Logout
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-2">
          <button 
            onClick={() => setActiveView('orders')}
            className={`w-full flex items-center justify-between p-4 text-xs font-bold uppercase tracking-widest transition-all ${activeView === 'orders' ? 'bg-black text-white shadow-lg' : 'hover:bg-gray-100'}`}
          >
            <div className="flex items-center">
              <Package size={16} className="mr-3" /> Orders
            </div>
            <ChevronRight size={14} />
          </button>
          <button 
            onClick={() => setActiveView('profile')}
            className={`w-full flex items-center justify-between p-4 text-xs font-bold uppercase tracking-widest transition-all ${activeView === 'profile' ? 'bg-black text-white shadow-lg' : 'hover:bg-gray-100'}`}
          >
            <div className="flex items-center">
              <UserIcon size={16} className="mr-3" /> Profile Info
            </div>
            <ChevronRight size={14} />
          </button>
          <button 
            onClick={() => setActiveView('settings')}
            className={`w-full flex items-center justify-between p-4 text-xs font-bold uppercase tracking-widest transition-all ${activeView === 'settings' ? 'bg-black text-white shadow-lg' : 'hover:bg-gray-100'}`}
          >
            <div className="flex items-center">
              <Settings size={16} className="mr-3" /> Preferences
            </div>
            <ChevronRight size={14} />
          </button>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-3">
          <div className="bg-white border border-gray-100 p-8 shadow-sm min-h-[400px]">
            {activeView === 'orders' && (
              <>
                <h2 className="text-xs font-bold uppercase tracking-[0.3em] mb-8 border-b border-gray-100 pb-4">Order History</h2>
                {orders.length > 0 ? (
                  <div className="space-y-6">
                    {orders.map(order => (
                      <div key={order.id} className="border border-gray-100 p-6 hover:shadow-md transition-all duration-300">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                          <div>
                            <p className="text-xs font-bold uppercase tracking-widest mb-1">Order #{order.id}</p>
                            <p className="text-[10px] text-gray-400">{new Date(order.createdAt).toLocaleDateString()}</p>
                          </div>
                          <div className="flex items-center space-x-4">
                            <span className={`px-4 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full ${getStatusStyle(order.status)}`}>
                              {order.status}
                            </span>
                            <p className="text-lg font-bold tracking-tight">${order.total}</p>
                          </div>
                        </div>
                        <div className="flex -space-x-4 overflow-hidden mb-6">
                          {order.items.map((item, idx) => (
                            <img 
                              key={idx} 
                              src={item.images[0]} 
                              className="w-16 h-20 object-cover border-2 border-white shadow-sm ring-1 ring-gray-100" 
                              alt={item.name} 
                            />
                          ))}
                        </div>
                        <div className="flex justify-between items-center">
                          <button 
                            onClick={() => setSelectedOrder(order)}
                            className="text-[10px] font-bold uppercase tracking-widest underline underline-offset-4 hover:text-amber-600 transition-all flex items-center"
                          >
                            <Eye size={12} className="mr-2" /> View Order Details
                          </button>
                          <p className="text-[10px] text-gray-400 uppercase tracking-widest">Logged to Cloud Sync</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-24">
                    <Package size={48} className="mx-auto text-gray-100 mb-4" />
                    <p className="text-gray-400 italic luxury-serif text-lg">You haven't placed any orders yet.</p>
                    <Link to="/shop" className="mt-4 inline-block text-[10px] font-bold uppercase tracking-widest underline">Start Shopping</Link>
                  </div>
                )}
              </>
            )}

            {activeView === 'profile' && (
              <div className="space-y-12 animate-fadeIn">
                <h2 className="text-xs font-bold uppercase tracking-[0.3em] mb-8 border-b border-gray-100 pb-4">Personal Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                   <div className="space-y-4">
                      <div className="flex items-center text-gray-400 mb-2">
                        <UserIcon size={16} className="mr-2" />
                        <span className="text-[10px] uppercase font-bold tracking-widest">General</span>
                      </div>
                      <p className="text-sm font-bold">{user.name}</p>
                      <p className="text-sm text-gray-500">{user.email}</p>
                   </div>
                   <div className="space-y-4">
                      <div className="flex items-center text-gray-400 mb-2">
                        <MapPin size={16} className="mr-2" />
                        <span className="text-[10px] uppercase font-bold tracking-widest">Default Address</span>
                      </div>
                      <p className="text-sm italic text-gray-500 luxury-serif">No address on file. Please add one during checkout.</p>
                   </div>
                </div>
                <button className="text-[10px] font-bold uppercase tracking-[0.2em] border border-black px-6 py-2 hover:bg-black hover:text-white transition-all">
                  Edit Profile
                </button>
              </div>
            )}

            {activeView === 'settings' && (
              <div className="space-y-12 animate-fadeIn">
                <h2 className="text-xs font-bold uppercase tracking-[0.3em] mb-8 border-b border-gray-100 pb-4">Account Preferences</h2>
                <div className="space-y-8">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold uppercase tracking-widest">Newsletter Subscription</p>
                      <p className="text-xs text-gray-400 mt-1">Receive early access to new collections and drops.</p>
                    </div>
                    <input type="checkbox" defaultChecked className="accent-black w-4 h-4" />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold uppercase tracking-widest">Order Notifications</p>
                      <p className="text-xs text-gray-400 mt-1">Get real-time updates on your shipment status.</p>
                    </div>
                    <input type="checkbox" defaultChecked className="accent-black w-4 h-4" />
                  </div>
                  <div className="pt-8 flex items-center text-red-600 cursor-pointer hover:underline text-xs font-bold uppercase tracking-widest">
                    <Trash2 size={16} className="mr-2" /> Delete Account
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Order Summary Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-[100] flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-2xl p-10 relative animate-fadeIn shadow-2xl overflow-y-auto max-h-[90vh] border border-gray-100">
            <button onClick={() => setSelectedOrder(null)} className="absolute top-6 right-6 hover:text-amber-600 transition-colors">
              <X size={24} />
            </button>
            <div className="flex justify-between items-start mb-2">
                <h2 className="text-3xl font-bold luxury-serif">Order Summary</h2>
                <span className={`px-4 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full ${getStatusStyle(selectedOrder.status)}`}>
                    {selectedOrder.status}
                </span>
            </div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-gray-400 mb-8">Order ID: #{selectedOrder.id}</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
              <div>
                <h3 className="text-[10px] font-bold uppercase tracking-widest mb-4 border-b border-gray-100 pb-2">Shipping Information</h3>
                <div className="space-y-3 text-sm">
                  <p className="flex justify-between"><span className="text-gray-400">Recipient</span> <span className="font-medium">{selectedOrder.billingDetails.name}</span></p>
                  <p className="flex justify-between"><span className="text-gray-400">Destination</span> <span className="font-medium text-right max-w-[150px]">{selectedOrder.billingDetails.address}</span></p>
                  <p className="flex justify-between"><span className="text-gray-400">Contact</span> <span className="font-medium">{selectedOrder.billingDetails.email}</span></p>
                </div>
              </div>
              <div>
                <h3 className="text-[10px] font-bold uppercase tracking-widest mb-4 border-b border-gray-100 pb-2">Payment Details</h3>
                <div className="space-y-3 text-sm">
                  <p className="flex justify-between"><span className="text-gray-400">Method</span> <span className="font-medium">{selectedOrder.billingDetails.paymentMethod}</span></p>
                  <p className="flex justify-between"><span className="text-gray-400">Placed On</span> <span className="font-medium">{new Date(selectedOrder.createdAt).toLocaleDateString()}</span></p>
                  <div className="pt-4 border-t border-gray-50 flex justify-between items-end">
                    <span className="text-gray-400 uppercase text-[10px] font-bold tracking-widest">Amount Paid</span>
                    <span className="text-2xl font-bold tracking-tighter">${selectedOrder.total}</span>
                  </div>
                </div>
              </div>
            </div>

            <h3 className="text-[10px] font-bold uppercase tracking-widest mb-4 border-b border-gray-100 pb-2">Purchased Items</h3>
            <div className="space-y-4">
              {selectedOrder.items.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
                  <div className="flex items-center">
                    <div className="w-14 h-18 bg-gray-50 mr-4 shrink-0 overflow-hidden">
                        <img src={item.images[0]} className="w-full h-full object-cover" alt={item.name} />
                    </div>
                    <div>
                      <p className="font-bold text-sm tracking-tight">{item.name}</p>
                      <p className="text-[10px] text-gray-400 uppercase tracking-widest mt-1">Size: {item.selectedSize} | Qty: {item.quantity}</p>
                    </div>
                  </div>
                  <p className="font-bold text-sm">${item.price * item.quantity}</p>
                </div>
              ))}
            </div>
            
            <button 
              onClick={() => setSelectedOrder(null)}
              className="w-full mt-12 py-4 border border-black text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all"
            >
              Return to History
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Account;
