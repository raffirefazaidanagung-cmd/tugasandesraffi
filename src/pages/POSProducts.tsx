import React, { useState, useMemo } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  Pencil, 
  Trash2, 
  Eye, 
  EyeOff, 
  Copy, 
  Download, 
  ArrowUpDown,
  MoreVertical,
  ChevronLeft,
  Package,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Coffee,
  IceCream,
  Utensils,
  Smartphone,
  LayoutGrid,
  List
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useStore } from '../context/StoreContext';
import { useNavigate } from 'react-router-dom';
import ProductFormModal from '../components/ProductFormModal';
import { Product } from '../types';

const POSProducts = () => {
  const { products, addProduct, updateProduct, deleteProduct, toggleProductStatus } = useStore();
  const navigate = useNavigate();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [filterStatus, setFilterStatus] = useState<'Semua' | 'Aktif' | 'Low Stock'>('Semua');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('table');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [showToast, setShowToast] = useState<{show: boolean, msg: string}>({show: false, msg: ''});

  // Categories extraction
  const categories = useMemo(() => {
    const base = ['Coffee', 'Non-Coffee', 'Snack', 'Food', 'Lainnya'];
    const existing = [...new Set(products.map(p => p.category))];
    return ['Semua', ...Array.from(new Set([...base, ...existing]))];
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchCategory = selectedCategory === 'Semua' || p.category === selectedCategory;
      const matchStatus = 
        filterStatus === 'Semua' || 
        (filterStatus === 'Aktif' && p.isActive) ||
        (filterStatus === 'Low Stock' && p.stock <= p.minStock);
      
      return matchSearch && matchCategory && matchStatus;
    });
  }, [products, searchQuery, selectedCategory, filterStatus]);

  const triggerToast = (msg: string) => {
    setShowToast({ show: true, msg });
    setTimeout(() => setShowToast({ show: false, msg: '' }), 3000);
  };

  const handleSaveProduct = (product: Product) => {
    if (editingProduct) {
      updateProduct(product.id, product);
      triggerToast('Produk berhasil diperbarui');
    } else {
      addProduct(product);
      triggerToast('Produk baru berhasil ditambah');
    }
    setIsModalOpen(false);
    setEditingProduct(null);
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Hapus produk ini dari katalog?')) {
      deleteProduct(id);
      triggerToast('Produk telah dihapus');
    }
  };

  const handleDuplicate = (product: Product) => {
    const duplicated = {
      ...product,
      id: `PRD-${Math.random().toString(36).substring(2, 9).toUpperCase()}`,
      name: `${product.name} (Copy)`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    addProduct(duplicated);
    triggerToast('Produk berhasil digandakan');
  };

  const exportCSV = () => {
    const headers = ['ID', 'Nama', 'Kategori', 'Harga Jual', 'HPP', 'Stok', 'Satuan', 'Status'];
    const rows = filteredProducts.map(p => [
      p.id, p.name, p.category, p.price, p.costPrice, p.stock, p.unit, p.isActive ? 'Aktif' : 'Non-Aktif'
    ]);
    
    const csvContent = "data:text/csv;charset=utf-8," 
      + headers.join(",") + "\n"
      + rows.map(r => r.join(",")).join("\n");
      
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Data_Katalog_POS_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getCategoryIcon = (category: string) => {
    switch(category.toLowerCase()) {
      case 'coffee': return <Coffee size={14} />;
      case 'non-coffee': return <IceCream size={14} />;
      case 'snack': return <Utensils size={14} />;
      case 'food': return <Utensils size={14} />;
      default: return <Smartphone size={14} />;
    }
  };

  return (
    <div className="max-w-[1600px] mx-auto space-y-8 pb-20">
      {/* Header Area */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/pos')}
            className="w-12 h-12 bg-white border border-slate-100 rounded-xl flex items-center justify-center text-slate-400 hover:text-brand-600 hover:border-brand-100 transition-all shadow-sm"
          >
            <ChevronLeft size={24} />
          </button>
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">Katalog Menu Kasir</h1>
            <p className="text-slate-500 font-medium">Kelola produk, kategori, dan ketersediaan menu POS.</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={exportCSV}
            className="flex items-center gap-2 px-5 py-3 bg-white border border-slate-100 text-slate-600 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-slate-50 transition-all"
          >
            <Download size={16} />
            Export CSV
          </button>
          <button 
            onClick={() => { setEditingProduct(null); setIsModalOpen(true); }}
            className="flex items-center gap-2 px-8 py-3 bg-brand-900 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-brand-950 transition-all shadow-xl shadow-brand-900/20 active:scale-95"
          >
            <Plus size={16} />
            Tambah Produk
          </button>
        </div>
      </div>

      {/* Analytics Brief */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
         <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm flex items-center gap-5">
            <div className="w-14 h-14 bg-brand-50 text-brand-600 rounded-2xl flex items-center justify-center">
               <Package size={24} />
            </div>
            <div>
               <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Produk</p>
               <h4 className="text-2xl font-black text-slate-900">{products.length} Items</h4>
            </div>
         </div>
         <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm flex items-center gap-5">
            <div className="w-14 h-14 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center">
               <AlertTriangle size={24} />
            </div>
            <div>
               <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Menipis</p>
               <h4 className="text-2xl font-black text-slate-900">{products.filter(p => p.stock <= p.minStock).length} Items</h4>
            </div>
         </div>
         <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm flex items-center gap-5">
            <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center">
               <CheckCircle2 size={24} />
            </div>
            <div>
               <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Aktif di Kasir</p>
               <h4 className="text-2xl font-black text-slate-900">{products.filter(p => p.isActive).length} Items</h4>
            </div>
         </div>
         <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm flex items-center gap-5">
            <div className="w-14 h-14 bg-rose-50 text-rose-600 rounded-2xl flex items-center justify-center">
               <XCircle size={24} />
            </div>
            <div>
               <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Non-Aktif</p>
               <h4 className="text-2xl font-black text-slate-900">{products.filter(p => !p.isActive).length} Items</h4>
            </div>
         </div>
      </div>

      {/* Control Bar */}
      <div className="bg-white p-5 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-1 items-center gap-4 w-full md:w-auto">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
            <input 
              type="text" 
              placeholder="Cari menu, kategori, atau ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-6 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold focus:bg-white focus:border-brand-500 outline-none transition-all"
            />
          </div>
          <div className="flex items-center gap-2 p-1.5 bg-slate-50 rounded-2xl border border-slate-100">
             <button 
              onClick={() => setViewMode('grid')}
              className={`p-2.5 rounded-xl transition-all ${viewMode === 'grid' ? 'bg-white text-brand-600 shadow-sm' : 'text-slate-400 hover:bg-white/50'}`}
             >
               <LayoutGrid size={18} />
             </button>
             <button 
              onClick={() => setViewMode('table')}
              className={`p-2.5 rounded-xl transition-all ${viewMode === 'table' ? 'bg-white text-brand-600 shadow-sm' : 'text-slate-400 hover:bg-white/50'}`}
             >
               <List size={18} />
             </button>
          </div>
        </div>

        <div className="flex items-center gap-4 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 scrollbar-none">
          <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-2xl border border-slate-100">
             <Filter size={14} className="text-slate-400" />
             <select 
               value={selectedCategory}
               onChange={(e) => setSelectedCategory(e.target.value)}
               className="bg-transparent text-xs font-black uppercase tracking-widest text-slate-600 outline-none cursor-pointer"
             >
               {categories.map(cat => (
                 <option key={cat} value={cat}>{cat}</option>
               ))}
             </select>
          </div>

          <div className="flex items-center gap-2 p-1.5 bg-slate-50 rounded-2xl border border-slate-100">
             {['Semua', 'Aktif', 'Low Stock'].map((status) => (
                <button
                  key={status}
                  onClick={() => setFilterStatus(status as any)}
                  className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                    filterStatus === status 
                      ? 'bg-white text-brand-600 shadow-sm' 
                      : 'text-slate-400 hover:text-slate-600'
                  }`}
                >
                  {status}
                </button>
             ))}
          </div>
        </div>
      </div>

      {/* Products List/Grid */}
      {viewMode === 'table' ? (
        <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden w-full">
          <div className="overflow-x-auto w-full">
            <table className="w-full text-left min-w-[800px]">
              <thead>
                <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Produk</th>
                <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Kategori</th>
                <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Harga (Jual/HPP)</th>
                <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Stok</th>
                <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredProducts.map((p) => (
                <motion.tr 
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  key={p.id}
                  className="group hover:bg-slate-50/30 transition-all"
                >
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center overflow-hidden border-2 border-white shadow-sm ring-1 ring-slate-100">
                         {p.image ? (
                           <img src={p.image} className="w-full h-full object-cover" />
                         ) : (
                           <Package size={20} className="text-slate-300" />
                         )}
                      </div>
                      <div>
                         <p className="font-black text-slate-900 tracking-tight">{p.name}</p>
                         <p className="text-[10px] font-mono text-slate-400 uppercase mt-0.5">{p.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-100/50 rounded-lg w-fit">
                       <span className="text-brand-500">{getCategoryIcon(p.category)}</span>
                       <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">{p.category}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <div>
                       <p className="text-sm font-black text-slate-900">Rp {p.price.toLocaleString('id-ID')}</p>
                       <p className="text-[10px] font-bold text-slate-400 uppercase">HPP: Rp {p.costPrice.toLocaleString('id-ID')}</p>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-3">
                       <div className="flex flex-col">
                          <p className={`text-sm font-black ${p.stock <= p.minStock ? 'text-rose-500' : 'text-slate-900'}`}>{p.stock} {p.unit}</p>
                          <div className="w-20 h-1 bg-slate-100 rounded-full mt-1.5 overflow-hidden">
                             <div 
                                className={`h-full rounded-full transition-all ${p.stock <= p.minStock ? 'bg-rose-500' : 'bg-emerald-500'}`} 
                                style={{ width: `${Math.min(100, (p.stock / 50) * 100)}%` }}
                             />
                          </div>
                       </div>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex flex-col gap-1.5">
                       <button 
                        onClick={() => toggleProductStatus(p.id, 'isActive')}
                        className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest w-fit border-2 transition-all ${
                          p.isActive 
                            ? 'bg-emerald-50 text-emerald-600 border-emerald-100' 
                            : 'bg-slate-50 text-slate-400 border-slate-100'
                        }`}
                       >
                         {p.isActive ? <Eye size={10} /> : <EyeOff size={10} />}
                         {p.isActive ? 'Aktif' : 'Draft'}
                       </button>
                       <button 
                        onClick={() => toggleProductStatus(p.id, 'isAvailable')}
                        className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest w-fit border-2 transition-all ${
                          p.isAvailable 
                            ? 'bg-blue-50 text-blue-600 border-blue-100' 
                            : 'bg-rose-50 text-rose-500 border-rose-100'
                        }`}
                       >
                         {p.isAvailable ? <CheckCircle2 size={10} /> : <AlertTriangle size={10} />}
                         {p.isAvailable ? 'Ready' : 'Habis'}
                       </button>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex items-center justify-end gap-2">
                       <button 
                        onClick={() => handleDuplicate(p)}
                        className="p-2.5 text-slate-400 hover:text-brand-600 hover:bg-brand-50 rounded-xl transition-all"
                        title="Duplicate"
                       >
                         <Copy size={16} />
                       </button>
                       <button 
                        onClick={() => handleEdit(p)}
                        className="p-2.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"
                        title="Edit"
                       >
                         <Pencil size={16} />
                       </button>
                       <button 
                        onClick={() => handleDelete(p.id)}
                        className="p-2.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all"
                        title="Delete"
                       >
                         <Trash2 size={16} />
                       </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
          </div>
          
          {filteredProducts.length === 0 && (
            <div className="p-20 text-center space-y-6">
               <div className="w-24 h-24 bg-slate-50 rounded-[2.5rem] flex items-center justify-center mx-auto text-slate-200">
                  <Package size={48} />
               </div>
               <div>
                  <h3 className="text-xl font-black text-slate-900 tracking-tight">Tidak Ada Produk Ditemukan</h3>
                  <p className="text-slate-400 font-medium">Coba cari kategori lain atau tambah produk baru.</p>
               </div>
               <button 
                onClick={() => { setEditingProduct(null); setIsModalOpen(true); }}
                className="px-8 py-3 bg-brand-900 text-white rounded-xl text-xs font-black uppercase tracking-widest"
               >
                 Tambah Produk Pertama
               </button>
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
           {filteredProducts.map((p) => (
             <motion.div 
               layout
               initial={{ opacity: 0, scale: 0.95 }}
               animate={{ opacity: 1, scale: 1 }}
               key={p.id}
               className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all group overflow-hidden"
             >
                <div className="aspect-square relative overflow-hidden bg-slate-50">
                   {p.image ? (
                     <img src={p.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                   ) : (
                     <div className="w-full h-full flex items-center justify-center text-slate-200">
                        <Package size={48} />
                     </div>
                   )}
                   <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                      <button 
                        onClick={() => handleEdit(p)}
                        className="w-10 h-10 bg-white shadow-xl rounded-xl flex items-center justify-center text-slate-400 hover:text-brand-600 transition-all"
                      >
                         <Pencil size={18} />
                      </button>
                      <button 
                        onClick={() => handleDelete(p.id)}
                        className="w-10 h-10 bg-white shadow-xl rounded-xl flex items-center justify-center text-slate-400 hover:text-rose-500 transition-all"
                      >
                         <Trash2 size={18} />
                      </button>
                   </div>
                   {!p.isActive && (
                      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-[2px] flex items-center justify-center">
                         <div className="px-4 py-1.5 bg-white rounded-full text-[10px] font-black uppercase tracking-widest text-slate-900">Draft</div>
                      </div>
                   )}
                </div>
                <div className="p-6 space-y-3">
                   <div className="flex items-center gap-1.5">
                      <span className="text-brand-600 grayscale brightness-125">{getCategoryIcon(p.category)}</span>
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{p.category}</span>
                   </div>
                   <h4 className="font-black text-slate-900 tracking-tight leading-tight line-clamp-1">{p.name}</h4>
                   <div className="flex items-end justify-between pt-2">
                      <div>
                         <p className="text-[10px] font-bold text-slate-400 uppercase">Harga Menu</p>
                         <p className="text-lg font-black text-brand-900 leading-none">Rp {p.price.toLocaleString('id-ID')}</p>
                      </div>
                      <div className="text-right">
                         <p className="text-[10px] font-bold text-slate-400 uppercase">Stok</p>
                         <p className={`text-xs font-black ${p.stock <= p.minStock ? 'text-rose-500' : 'text-slate-600'}`}>{p.stock} {p.unit}</p>
                      </div>
                   </div>
                </div>
             </motion.div>
           ))}
        </div>
      )}

      {/* Form Modal */}
      <ProductFormModal 
        isOpen={isModalOpen}
        onClose={() => { setIsModalOpen(false); setEditingProduct(null); }}
        onSave={handleSaveProduct}
        initialData={editingProduct}
        categories={categories.filter(c => c !== 'Semua')}
        onAddCategory={(cat) => { /* categories are derived from products automatically */ }}
      />

      {/* Toast Notification */}
      <AnimatePresence>
        {showToast.show && (
          <motion.div 
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-3 px-8 py-4 bg-emerald-600 text-white rounded-2xl shadow-2xl shadow-emerald-900/40"
          >
            <CheckCircle2 size={20} />
            <span className="font-black text-sm uppercase tracking-widest">{showToast.msg}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default POSProducts;
