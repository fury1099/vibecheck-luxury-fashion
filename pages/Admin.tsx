
import React, { useState } from 'react';
import { useStore } from '../store';
import { Plus, Edit, Trash2, Package, ShoppingBag, LayoutDashboard, X, Image as ImageIcon, Eye } from 'lucide-react';
import { Product, Category, Order } from '../types';

const Admin: React.FC = () => {
  const { products, setProducts, orders } = useStore();
  const [activeTab, setActiveTab] = useState<'dashboard' | 'products' | 'orders'>('dashboard');
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'add' | 'edit'>('add');
  const [editingId, setEditingId] = useState<string | null>(null);

  // Order Detail Modal
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    category: 'Men' as Category,
    price: 0,
    stock: 0,
    description: '',
    images: ['']
  });

  // Stats
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const totalSales = orders.length;
  const totalItems = products.length;

  const handleDeleteProduct = (id: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      setProducts(prev => prev.filter(p => p.id !== id));
    }
  };

  const openAddModal = () => {
    setModalMode('add');
    setEditingId(null);
    setFormData({
      name: '',
      category: 'Men',
      price: 0,
      stock: 0,
      description: 'A premium essential designed for the modern wardrobe.',
      images: ['https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=800']
    });
    setIsModalOpen(true);
  };

  const openEditModal = (product: Product) => {
    setModalMode('edit');
    setEditingId(product.id);
    setFormData({
      name: product.name,
      category: product.category,
      price: product.price,
      stock: product.stock,
      description: product.description,
      images: product.images && product.images.length > 0 ? [...product.images] : ['']
    });
    setIsModalOpen(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (modalMode === 'add') {
      const newProduct: Product = {
        ...formData,
        id: Math.random().toString(36).substr(2, 9),
        sizes: ['S', 'M', 'L', 'XL'],
        colors: ['Black', 'White'],
        isNew: true
      };
      setProducts(prev => [newProduct, ...prev]);
    } else if (modalMode === 'edit' && editingId) {
      setProducts(prev => prev.map(p => 
        p.id === editingId 
          ? { ...p, ...formData } 
          : p
      ));
    }

    setIsModalOpen(false);
  };

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'SUCCESS':
        return 'bg-green-100 text-green-700';
      case 'Pending':
        return 'bg-amber-100 text-amber-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-16 animate-fadeIn">
      <div className="flex justify-between items-center mb-12">
        <h1 className="text-4xl font-bold luxury-serif">Admin Console</h1>
        <div className="flex bg-gray-100 p-1 rounded-md">
          {[
            { id: 'dashboard', icon: LayoutDashboard },
            { id: 'products', icon: ShoppingBag },
            { id: 'orders', icon: Package }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`p-2 flex items-center space-x-2 px-6 rounded-md transition-all ${activeTab === tab.id ? 'bg-white shadow-sm text-black' : 'text-gray-400 hover:text-gray-600'}`}
            >
              <tab.icon size={18} />
              <span className="text-[10px] font-bold uppercase tracking-widest hidden sm:inline">{tab.id}</span>
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'dashboard' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white border border-gray-100 p-10 flex flex-col items-center text-center shadow-sm">
            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Total Revenue</span>
            <span className="text-4xl font-bold luxury-serif">${totalRevenue}</span>
          </div>
          <div className="bg-white border border-gray-100 p-10 flex flex-col items-center text-center shadow-sm">
            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Orders Placed</span>
            <span className="text-4xl font-bold luxury-serif">{totalSales}</span>
          </div>
          <div className="bg-white border border-gray-100 p-10 flex flex-col items-center text-center shadow-sm">
            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Live Products</span>
            <span className="text-4xl font-bold luxury-serif">{totalItems}</span>
          </div>
        </div>
      )}

      {activeTab === 'products' && (
        <div className="space-y-8">
          <div className="flex justify-between items-center">
            <h2 className="text-xs font-bold uppercase tracking-widest">Inventory Management</h2>
            <button 
              onClick={openAddModal}
              className="flex items-center px-6 py-2 bg-black text-white text-[10px] font-bold uppercase tracking-widest hover:bg-amber-600 transition-all"
            >
              <Plus size={14} className="mr-2" /> Add Product
            </button>
          </div>
          
          <div className="bg-white border border-gray-100 overflow-hidden shadow-sm">
            <table className="w-full text-left text-xs uppercase tracking-widest">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="px-6 py-4 font-bold">Product</th>
                  <th className="px-6 py-4 font-bold">Category</th>
                  <th className="px-6 py-4 font-bold">Price</th>
                  <th className="px-6 py-4 font-bold">Stock</th>
                  <th className="px-6 py-4 font-bold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {products.map(product => (
                  <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 flex items-center">
                      <img src={product.images[0]} className="w-10 h-10 object-cover mr-4" />
                      <span className="font-bold">{product.name}</span>
                    </td>
                    <td className="px-6 py-4 text-gray-400">{product.category}</td>
                    <td className="px-6 py-4 font-semibold">${product.price}</td>
                    <td className="px-6 py-4 text-gray-400">{product.stock}</td>
                    <td className="px-6 py-4">
                      <div className="flex space-x-3">
                        <button 
                          onClick={() => openEditModal(product)}
                          className="text-gray-400 hover:text-black transition-colors"
                        >
                          <Edit size={16} />
                        </button>
                        <button 
                          onClick={() => handleDeleteProduct(product.id)}
                          className="text-gray-400 hover:text-red-500 transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'orders' && (
        <div className="space-y-8">
          <h2 className="text-xs font-bold uppercase tracking-widest">Order Management</h2>
          <div className="bg-white border border-gray-100 overflow-hidden shadow-sm">
             <table className="w-full text-left text-xs uppercase tracking-widest">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="px-6 py-4 font-bold">Order ID</th>
                  <th className="px-6 py-4 font-bold">Customer</th>
                  <th className="px-6 py-4 font-bold">Total</th>
                  <th className="px-6 py-4 font-bold">Status</th>
                  <th className="px-6 py-4 font-bold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {orders.map(order => (
                  <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-bold">#{order.id}</td>
                    <td className="px-6 py-4 text-gray-400">{order.billingDetails.name}</td>
                    <td className="px-6 py-4 font-semibold">${order.total}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-sm text-[8px] font-bold ${getStatusBadge(order.status)}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button 
                        onClick={() => setSelectedOrder(order)}
                        className="text-[10px] font-bold border border-gray-100 px-3 py-1 hover:border-black transition-all flex items-center"
                      >
                        <Eye size={12} className="mr-1" /> Manage
                      </button>
                    </td>
                  </tr>
                ))}
                {orders.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-gray-400 italic">No orders available yet.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Product Form Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg p-10 relative animate-fadeIn shadow-2xl overflow-y-auto max-h-[90vh]">
            <button onClick={() => setIsModalOpen(false)} className="absolute top-6 right-6 hover:text-amber-600 transition-colors">
              <X size={24} />
            </button>
            <h2 className="text-3xl font-bold luxury-serif mb-8">
              {modalMode === 'add' ? 'Add New Product' : 'Edit Product'}
            </h2>
            <form onSubmit={handleSaveProduct} className="space-y-6">
              {/* Image Preview & URL */}
              <div className="space-y-4">
                <label className="text-[10px] uppercase tracking-widest text-gray-400">Product Image URL</label>
                <div className="flex items-start space-x-6">
                  <div className="w-24 h-32 bg-gray-100 border border-gray-200 flex items-center justify-center overflow-hidden shrink-0">
                    {formData.images[0] ? (
                      <img src={formData.images[0]} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                      <ImageIcon className="text-gray-300" size={24} />
                    )}
                  </div>
                  <div className="flex-grow space-y-2">
                    <input 
                      required
                      className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-black transition-colors bg-transparent text-xs" 
                      value={formData.images[0]}
                      onChange={e => setFormData({ ...formData, images: [e.target.value] })}
                      placeholder="Enter Image URL (Unsplash/Imgur etc.)" 
                    />
                    <p className="text-[9px] text-gray-400 italic">Provide a direct URL to a high-quality fashion image.</p>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-gray-400">Product Name</label>
                <input 
                  required
                  className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-black transition-colors bg-transparent" 
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., Midnight Silk Scarf" 
                />
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-gray-400">Category</label>
                  <select 
                    className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-black transition-colors bg-transparent"
                    value={formData.category}
                    onChange={e => setFormData({ ...formData, category: e.target.value as Category })}
                  >
                    <option value="Men">Men</option>
                    <option value="Women">Women</option>
                    <option value="New Arrivals">New Arrivals</option>
                    <option value="Best Sellers">Best Sellers</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-gray-400">Price ($)</label>
                  <input 
                    required
                    type="number" 
                    step="0.01"
                    className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-black transition-colors bg-transparent" 
                    value={formData.price || ''}
                    onChange={e => setFormData({ ...formData, price: Number(e.target.value) || 0 })}
                    placeholder="0.00" 
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-gray-400">Stock Count</label>
                <input 
                  required
                  type="number" 
                  className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-black transition-colors bg-transparent" 
                  value={formData.stock || ''}
                  onChange={e => setFormData({ ...formData, stock: Math.floor(Number(e.target.value) || 0) })}
                  placeholder="0" 
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-gray-400">Description</label>
                <textarea 
                  className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-black transition-colors bg-transparent h-20 resize-none text-sm" 
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe the aesthetic..." 
                />
              </div>

              <button 
                type="submit"
                className="w-full py-4 bg-black text-white text-xs font-bold uppercase tracking-widest hover:bg-amber-600 transition-all mt-6"
              >
                {modalMode === 'add' ? 'Create Product' : 'Save Changes'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-2xl p-10 relative animate-fadeIn shadow-2xl overflow-y-auto max-h-[90vh]">
            <button onClick={() => setSelectedOrder(null)} className="absolute top-6 right-6 hover:text-amber-600 transition-colors">
              <X size={24} />
            </button>
            <h2 className="text-3xl font-bold luxury-serif mb-2">Order Details</h2>
            <p className="text-[10px] uppercase tracking-[0.3em] text-gray-400 mb-8">Order ID: #{selectedOrder.id}</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
              <div>
                <h3 className="text-[10px] font-bold uppercase tracking-widest mb-4 border-b border-gray-100 pb-2">Customer Info</h3>
                <div className="space-y-2 text-sm">
                  <p><span className="text-gray-400">Name:</span> {selectedOrder.billingDetails.name}</p>
                  <p><span className="text-gray-400">Email:</span> {selectedOrder.billingDetails.email}</p>
                  <p><span className="text-gray-400">Address:</span> {selectedOrder.billingDetails.address}</p>
                  <p><span className="text-gray-400">Payment:</span> {selectedOrder.billingDetails.paymentMethod}</p>
                </div>
              </div>
              <div>
                <h3 className="text-[10px] font-bold uppercase tracking-widest mb-4 border-b border-gray-100 pb-2">Order Summary</h3>
                <div className="space-y-2 text-sm">
                  <p><span className="text-gray-400">Date:</span> {new Date(selectedOrder.createdAt).toLocaleString()}</p>
                  <p><span className="text-gray-400">Status:</span> <span className="text-green-600 font-bold">{selectedOrder.status}</span></p>
                  <p className="text-xl font-bold mt-4">Total: ${selectedOrder.total}</p>
                </div>
              </div>
            </div>

            <h3 className="text-[10px] font-bold uppercase tracking-widest mb-4 border-b border-gray-100 pb-2">Items Purchased</h3>
            <div className="space-y-4">
              {selectedOrder.items.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                  <div className="flex items-center">
                    <img src={item.images[0]} className="w-12 h-16 object-cover mr-4" />
                    <div>
                      <p className="font-bold text-sm">{item.name}</p>
                      <p className="text-[10px] text-gray-400 uppercase">Size: {item.selectedSize} | Qty: {item.quantity}</p>
                    </div>
                  </div>
                  <p className="font-bold">${item.price * item.quantity}</p>
                </div>
              ))}
            </div>
            
            <button 
              onClick={() => setSelectedOrder(null)}
              className="w-full mt-10 py-4 border border-black text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all"
            >
              Close Details
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;
