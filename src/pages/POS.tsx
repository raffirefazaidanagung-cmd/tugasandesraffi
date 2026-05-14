import React from 'react';
import { 
  Search, 
  Plus, 
  Minus, 
  Trash2, 
  CreditCard, 
  Banknote, 
  QrCode,
  ShoppingCart,
  User,
  Ticket,
  Settings,
  AlertCircle,
  Package
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';

import { useStore } from '../context/StoreContext';
import { Product, Order } from '../types';

const POS = () => {
  const { products, addOrder, companyProfile } = useStore();
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = React.useState('All');
  const [searchQuery, setSearchQuery] = React.useState('');
  const [cart, setCart] = React.useState<any[]>([]);
  const [isProcessing, setIsProcessing] = React.useState(false);

  // Dynamically derive categories from active products
  const categories = React.useMemo(() => {
    const activeProducts = products.filter(p => p.isActive);
    const cats = [...new Set(activeProducts.map(p => p.category))];
    return ['All', ...cats];
  }, [products]);

  const filteredProducts = products.filter(p => 
    p.isActive &&
    (selectedCategory === 'All' || p.category === selectedCategory) &&
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQty = (id: number, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.qty + delta;
        return newQty > 0 ? { ...item, qty: newQty } : item;
      }
      return item;
    }));
  };

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const tax = subtotal * (companyProfile.defaultTaxPct / 100);
  const total = subtotal + tax;

  const handleCheckout = () => {
    if (cart.length === 0) return;
    
    setIsProcessing(true);
    
    // Simulate a bit of processing
    setTimeout(() => {
      const newOrder: Order = {
        id: `ORD-${Date.now()}`,
        items: [...cart],
        subtotal,
        tax,
        total,
        timestamp: new Date().toISOString(),
        paymentMethod: 'Cash'
      };
      
      addOrder(newOrder);
      setCart([]);
      setIsProcessing(false);
      alert('Pesanan berhasil diselesaikan!');
    }, 1000);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-auto lg:h-[calc(100vh-120px)]">
      {/* Product Section */}
      <div className="flex-1 flex flex-col min-w-0 bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm h-[60vh] lg:h-auto">
        <div className="p-6 border-b border-slate-100">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
            <div className="flex items-center gap-3">
               <h2 className="text-2xl font-black text-slate-900 tracking-tight">Menu Produk</h2>
               <div className="w-px h-6 bg-slate-200 hidden md:block"></div>
               <button 
                onClick={() => navigate('/pos/products')}
                className="flex items-center gap-2 px-4 py-2 bg-slate-50 text-slate-500 hover:text-brand-600 hover:bg-brand-50 rounded-xl text-xs font-black uppercase tracking-widest transition-all border border-transparent hover:border-brand-200 shadow-sm"
               >
                 <Settings size={14} />
                 Kelola Menu
               </button>
            </div>
            <div className="relative w-full md:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Cari menu minuman/snack..." 
                className="w-full pl-10 pr-4 py-2 bg-slate-100 border-none rounded-xl text-sm focus:ring-2 focus:ring-brand-500 transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="flex gap-2 mt-6 overflow-x-auto pb-2 scrollbar-none">
            {categories.map(cat => (
              <button 
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === cat 
                    ? 'bg-brand-600 text-white shadow-lg shadow-brand-100' 
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 scrollbar-thin scrollbar-thumb-slate-200">
          <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-6">
            <AnimatePresence>
              {filteredProducts.map(product => (
                <motion.div 
                  layout
                  key={product.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className={`bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm transition-all duration-300 group ${
                    product.isAvailable && product.stock > 0 
                      ? 'cursor-pointer hover:shadow-xl hover:border-brand-200 hover:-translate-y-1' 
                      : 'opacity-70 cursor-not-allowed grayscale'
                  }`}
                  onClick={() => product.isAvailable && product.stock > 0 && addToCart(product)}
                >
                  <div className="h-32 sm:h-40 overflow-hidden relative bg-slate-50 flex items-center justify-center">
                    {product.image ? (
                       <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    ) : (
                       <Package size={32} className="text-slate-200" />
                    )}
                    {product.isAvailable && product.stock > 0 ? (
                      <div className="absolute top-2 right-2 p-1.5 bg-white/90 backdrop-blur rounded-lg shadow-sm">
                         <Plus size={16} className="text-brand-600" />
                      </div>
                    ) : (
                      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-[2px] flex items-center justify-center p-4">
                         <div className="bg-white px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-xl shadow-slate-900/50">
                            <AlertCircle size={12} className="text-rose-500" />
                            <span className="text-[10px] font-black text-slate-900 uppercase tracking-widest">Stok Habis</span>
                         </div>
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <p className="text-xs font-bold text-brand-600 uppercase tracking-wider mb-1">{product.category}</p>
                    <h4 className="font-bold text-slate-900 line-clamp-1">{product.name}</h4>
                    <p className="text-brand-700 font-bold mt-2">Rp {product.price.toLocaleString('id-ID')}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Cart Section */}
      <div className="w-full lg:w-[400px] flex flex-col bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-2">
            <ShoppingCart className="text-brand-600" size={24} />
            <h3 className="text-xl font-bold text-slate-900">Keranjang</h3>
          </div>
          <span className="bg-brand-100 text-brand-700 text-xs font-bold px-3 py-1 rounded-full">
            {cart.length} Item
          </span>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-5 scrollbar-thin scrollbar-thumb-slate-200">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-10">
              <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                <ShoppingCart className="text-slate-300" size={40} />
              </div>
              <p className="text-slate-400 font-medium whitespace-pre-line">
                Belum ada produk dikeranjang.{'\n'}Pilih menu untuk memulai.
              </p>
            </div>
          ) : (
            <AnimatePresence initial={false}>
              {cart.map(item => (
                <motion.div 
                  key={item.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex items-center gap-4 group"
                >
                  <div className="w-14 h-14 rounded-xl overflow-hidden border border-slate-100 shadow-sm flex-shrink-0 bg-slate-50 flex items-center justify-center">
                    {item.image ? (
                       <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    ) : (
                       <Package size={20} className="text-slate-300" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-slate-900 truncate text-sm">{item.name}</p>
                    <p className="text-brand-600 font-bold text-xs mt-1">Rp {item.price.toLocaleString('id-ID')}</p>
                  </div>
                  <div className="flex items-center bg-slate-100 rounded-lg p-1 gap-1">
                    <button 
                      onClick={() => updateQty(item.id, -1)}
                      className="p-1 text-slate-600 hover:text-brand-600 transition-colors"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-6 text-center text-xs font-bold text-slate-900">{item.qty}</span>
                    <button 
                      onClick={() => updateQty(item.id, 1)}
                      className="p-1 text-slate-600 hover:text-brand-600 transition-colors"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="p-2 text-slate-300 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>

        <div className="p-6 bg-slate-50 space-y-4">
          <div className="flex items-center gap-2 p-3 bg-white rounded-xl border border-dashed border-slate-200 text-slate-500 cursor-pointer hover:border-brand-400 hover:text-brand-600 transition-all group">
            <Ticket size={18} className="group-hover:rotate-12 transition-transform" />
            <span className="text-sm font-medium">Gunakan kupon / voucher...</span>
          </div>

          <div className="space-y-2 pt-2">
            <div className="flex justify-between text-sm text-slate-500">
              <span>Subtotal</span>
              <span className="font-semibold">Rp {subtotal.toLocaleString('id-ID')}</span>
            </div>
            <div className="flex justify-between text-sm text-slate-500">
              <span>Pajak ({companyProfile.defaultTaxPct}%)</span>
              <span className="font-semibold">Rp {tax.toLocaleString('id-ID')}</span>
            </div>
            <div className="flex justify-between text-lg font-bold text-slate-900 border-t border-slate-200 pt-2 mt-2">
              <span>Total</span>
              <span>Rp {total.toLocaleString('id-ID')}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-4">
            <button 
              onClick={() => handleCheckout()}
              className="flex flex-col items-center justify-center gap-2 p-3 rounded-2xl border-2 border-slate-200 hover:border-brand-500 hover:bg-brand-50 transition-all group"
            >
              <QrCode size={20} className="text-slate-400 group-hover:text-brand-600" />
              <span className="text-[10px] font-bold text-slate-500 group-hover:text-brand-600 uppercase tracking-widest">QRIS / E-Wallet</span>
            </button>
            <button 
              onClick={() => handleCheckout()}
              className="flex flex-col items-center justify-center gap-2 p-3 rounded-2xl border-2 border-slate-200 hover:border-brand-500 hover:bg-brand-50 transition-all group"
            >
              <Banknote size={20} className="text-slate-400 group-hover:text-brand-600" />
              <span className="text-[10px] font-bold text-slate-500 group-hover:text-brand-600 uppercase tracking-widest">Tunai / Cash</span>
            </button>
          </div>

          <button 
            disabled={cart.length === 0 || isProcessing}
            onClick={() => handleCheckout()}
            className="w-full py-4 bg-brand-600 text-white rounded-2xl font-bold shadow-lg shadow-brand-200 hover:bg-brand-700 disabled:bg-slate-300 disabled:shadow-none transition-all flex items-center justify-center gap-2 mt-2"
          >
            {isProcessing ? 'Memproses...' : 'Selesaikan Pesanan'}
            <CreditCard size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default POS;
