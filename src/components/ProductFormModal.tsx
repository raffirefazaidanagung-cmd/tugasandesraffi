import React, { useState, useEffect } from 'react';
import { 
  X, 
  Upload, 
  Plus, 
  Trash2, 
  Check, 
  AlertCircle,
  HelpCircle,
  Package,
  DollarSign,
  Layers,
  Info,
  Image as ImageIcon,
  Save
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product } from '../types';

interface ProductFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (product: Product) => void;
  initialData?: Product | null;
  categories: string[];
  onAddCategory: (category: string) => void;
}

const ProductFormModal: React.FC<ProductFormModalProps> = ({ 
  isOpen, 
  onClose, 
  onSave, 
  initialData,
  categories,
  onAddCategory
}) => {
  const [formData, setFormData] = useState<Partial<Product>>({
    name: '',
    category: categories[0] || 'Coffee',
    price: 0,
    costPrice: 0,
    description: '',
    stock: 0,
    minStock: 5,
    unit: 'Cup',
    isActive: true,
    isAvailable: true,
    image: ''
  });

  const [newCategory, setNewCategory] = useState('');
  const [isAddingCategory, setIsAddingCategory] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    } else {
      setFormData({
        name: '',
        category: categories[0] || 'Coffee',
        price: 0,
        costPrice: 0,
        description: '',
        stock: 0,
        minStock: 5,
        unit: 'Cup',
        isActive: true,
        isAvailable: true,
        image: ''
      });
    }
    setErrors({});
  }, [initialData, categories, isOpen]);

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.name) newErrors.name = 'Nama produk wajib diisi';
    if (!formData.category) newErrors.category = 'Kategori wajib dipilih';
    if (!formData.price || formData.price <= 0) newErrors.price = 'Harga jual harus lebih dari 0';
    if (formData.stock === undefined || formData.stock < 0) newErrors.stock = 'Stok tidak boleh negatif';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (validate()) {
      const now = new Date().toISOString();
      const product: Product = {
        ...formData as Product,
        id: formData.id || `PRD-${Math.random().toString(36).substring(2, 9).toUpperCase()}`,
        createdAt: formData.createdAt || now,
        updatedAt: now,
      };
      onSave(product);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, image: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddCategorySubmit = () => {
    if (newCategory.trim()) {
      onAddCategory(newCategory.trim());
      setFormData(prev => ({ ...prev, category: newCategory.trim() }));
      setNewCategory('');
      setIsAddingCategory(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[60]"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 w-full max-w-xl bg-white shadow-2xl z-[70] overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-white sticky top-0 z-10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-brand-50 rounded-2xl flex items-center justify-center text-brand-600 shadow-sm">
                  <Plus size={24} />
                </div>
                <div>
                  <h2 className="text-xl font-black text-slate-900 tracking-tight">
                    {initialData ? 'Edit Produk' : 'Tambah Produk Baru'}
                  </h2>
                  <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">POS Inventory System</p>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="w-10 h-10 rounded-xl bg-slate-50 text-slate-400 hover:text-brand-600 hover:bg-brand-50 transition-all flex items-center justify-center"
              >
                <X size={20} />
              </button>
            </div>

            {/* Form Content */}
            <div className="flex-1 overflow-y-auto p-8 space-y-10 scrollbar-thin scrollbar-thumb-slate-200">
              
              {/* Image Upload */}
              <div className="space-y-4">
                <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Foto Produk</label>
                <div className="flex items-center gap-6">
                  <div className="relative group">
                    <div className="w-32 h-32 rounded-[2rem] bg-slate-50 border-4 border-slate-100 flex items-center justify-center overflow-hidden shadow-inner group-hover:border-brand-100 transition-all">
                      {formData.image ? (
                        <img src={formData.image} alt="Product" className="w-full h-full object-cover" />
                      ) : (
                        <ImageIcon size={32} className="text-slate-200" />
                      )}
                    </div>
                    <label className="absolute -bottom-2 -right-2 p-2.5 bg-brand-600 text-white rounded-xl shadow-lg shadow-brand-500/30 cursor-pointer hover:bg-brand-700 transition-all active:scale-90">
                      <Upload size={16} />
                      <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                    </label>
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-bold text-slate-600 mb-1">Rekomendasi Gambar</p>
                    <p className="text-[10px] text-slate-400 leading-relaxed font-medium">Gunakan foto dengan aspek rasio 1:1 (persegi) dengan format JPG, PNG, atau WEBP. Maksimum ukuran file 2MB.</p>
                    {formData.image && (
                      <button 
                        onClick={() => setFormData(prev => ({ ...prev, image: '' }))}
                        className="mt-3 text-[10px] font-bold text-rose-500 hover:text-rose-600 flex items-center gap-1.5 transition-all"
                      >
                        <Trash2 size={12} />
                        Hapus Foto
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Basic Info */}
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-2">
                   <div className="w-1 h-4 bg-brand-500 rounded-full"></div>
                   <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">Informasi Dasar</h3>
                </div>
                
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Nama Produk*</label>
                  <input 
                    type="text" 
                    placeholder="Contoh: Es Teh Manis"
                    value={formData.name}
                    onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    className={`w-full px-5 py-4 bg-slate-50 border ${errors.name ? 'border-rose-300' : 'border-slate-100'} rounded-2xl text-sm font-bold focus:bg-white focus:border-brand-500 outline-none transition-all shadow-sm`}
                  />
                  {errors.name && <p className="text-[10px] font-bold text-rose-500 ml-1">{errors.name}</p>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Kategori*</label>
                      {isAddingCategory ? (
                        <div className="flex gap-2">
                           <input 
                             autoFocus
                             type="text" 
                             placeholder="Nama kategori..."
                             value={newCategory}
                             onChange={e => setNewCategory(e.target.value)}
                             onKeyPress={e => e.key === 'Enter' && handleAddCategorySubmit()}
                             className="flex-1 px-4 py-4 bg-white border border-brand-200 rounded-2xl text-sm font-bold focus:border-brand-500 outline-none shadow-sm shadow-brand-500/5"
                           />
                           <button 
                             onClick={handleAddCategorySubmit}
                             className="p-4 bg-brand-600 text-white rounded-2xl hover:bg-brand-700 shadow-lg shadow-brand-500/20"
                           >
                             <Check size={18} />
                           </button>
                        </div>
                      ) : (
                        <div className="flex gap-2">
                          <select 
                            value={formData.category}
                            onChange={e => setFormData(prev => ({ ...prev, category: e.target.value }))}
                            className={`flex-1 px-5 py-4 bg-slate-50 border ${errors.category ? 'border-rose-300' : 'border-slate-100'} rounded-2xl text-sm font-bold focus:bg-white focus:border-brand-500 outline-none transition-all shadow-sm`}
                          >
                            {categories.map(cat => (
                              <option key={cat} value={cat}>{cat}</option>
                            ))}
                          </select>
                          <button 
                             onClick={() => setIsAddingCategory(true)}
                             className="p-4 bg-white border border-slate-100 text-slate-400 hover:text-brand-600 hover:border-brand-200 rounded-2xl shadow-sm transition-all"
                           >
                             <Plus size={18} />
                           </button>
                        </div>
                      )}
                   </div>
                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Satuan</label>
                      <select 
                        value={formData.unit}
                        onChange={e => setFormData(prev => ({ ...prev, unit: e.target.value }))}
                        className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold focus:bg-white focus:border-brand-500 outline-none transition-all shadow-sm"
                      >
                        <option>Cup</option>
                        <option>Pcs</option>
                        <option>Porsi</option>
                        <option>Lusin</option>
                        <option>Kg</option>
                        <option>Liter</option>
                      </select>
                   </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Harga Modal / HPP</label>
                      <div className="relative">
                        <span className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">Rp</span>
                        <input 
                          type="number" 
                          placeholder="0"
                          value={formData.costPrice || ''}
                          onChange={e => setFormData(prev => ({ ...prev, costPrice: Number(e.target.value) }))}
                          className="w-full pl-12 pr-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold focus:bg-white focus:border-brand-500 outline-none transition-all shadow-sm"
                        />
                      </div>
                   </div>
                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Harga Jual*</label>
                      <div className="relative">
                         <span className="absolute left-5 top-1/2 -translate-y-1/2 text-brand-500 font-black text-sm">Rp</span>
                         <input 
                          type="number" 
                          placeholder="0"
                          value={formData.price || ''}
                          onChange={e => setFormData(prev => ({ ...prev, price: Number(e.target.value) }))}
                          className={`w-full pl-12 pr-5 py-4 bg-slate-50 border ${errors.price ? 'border-rose-300' : 'border-slate-100'} rounded-2xl text-sm font-bold focus:bg-white focus:border-brand-500 outline-none transition-all shadow-sm`}
                        />
                      </div>
                      {errors.price && <p className="text-[10px] font-bold text-rose-500 ml-1">{errors.price}</p>}
                   </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Deskripsi Produk (Opsional)</label>
                  <textarea 
                    rows={3}
                    placeholder="Jelaskan detail produk di sini..."
                    value={formData.description}
                    onChange={e => setFormData(prev => ({ ...prev, description: e.target.value }))}
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold focus:bg-white focus:border-brand-500 outline-none transition-all resize-none shadow-sm"
                  />
                </div>
              </div>

              {/* Inventory Control */}
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-2">
                   <div className="w-1 h-4 bg-brand-500 rounded-full"></div>
                   <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">Kontrol Stok</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Stok Saat Ini*</label>
                      <input 
                        type="number" 
                        value={formData.stock}
                        onChange={e => setFormData(prev => ({ ...prev, stock: Number(e.target.value) }))}
                        className={`w-full px-5 py-4 bg-slate-50 border ${errors.stock ? 'border-rose-300' : 'border-slate-100'} rounded-2xl text-sm font-bold focus:bg-white focus:border-brand-500 outline-none transition-all shadow-sm`}
                      />
                      {errors.stock && <p className="text-[10px] font-bold text-rose-500 ml-1">{errors.stock}</p>}
                   </div>
                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-1.5">
                        Minimum Stock
                        <HelpCircle size={10} className="text-slate-300" />
                      </label>
                      <input 
                        type="number" 
                        value={formData.minStock}
                        onChange={e => setFormData(prev => ({ ...prev, minStock: Number(e.target.value) }))}
                        className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold focus:bg-white focus:border-brand-500 outline-none transition-all shadow-sm"
                      />
                      <p className="text-[9px] text-slate-400 font-medium italic mt-1">*Sistem akan memberi peringatan jika stok ≤ {formData.minStock}</p>
                   </div>
                </div>

                {/* Status Toggles */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="p-5 rounded-2xl bg-brand-50/50 border border-brand-100 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                         <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${formData.isActive ? 'bg-brand-600 text-white' : 'bg-slate-200 text-slate-400'}`}>
                            {formData.isActive ? <Check size={20} /> : <X size={20} />}
                         </div>
                         <div>
                            <p className="text-xs font-black text-slate-900 uppercase tracking-tight">Status Produk</p>
                            <p className="text-[10px] font-bold text-brand-600 uppercase tracking-widest">{formData.isActive ? 'Aktif' : 'Non-Aktif'}</p>
                         </div>
                      </div>
                      <button 
                        onClick={() => setFormData(prev => ({ ...prev, isActive: !prev.isActive }))}
                        className={`w-12 h-6 rounded-full relative transition-all ${formData.isActive ? 'bg-brand-600' : 'bg-slate-300'}`}
                      >
                         <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${formData.isActive ? 'right-1' : 'left-1'}`} />
                      </button>
                   </div>

                   <div className="p-5 rounded-2xl bg-indigo-50/50 border border-indigo-100 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                         <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${formData.isAvailable ? 'bg-indigo-600 text-white' : 'bg-rose-500 text-white'}`}>
                            {formData.isAvailable ? <Check size={20} /> : <AlertCircle size={20} />}
                         </div>
                         <div>
                            <p className="text-xs font-black text-slate-900 uppercase tracking-tight">Ketersediaan</p>
                            <p className={`text-[10px] font-bold uppercase tracking-widest ${formData.isAvailable ? 'text-indigo-600' : 'text-rose-500'}`}>
                               {formData.isAvailable ? 'Tersedia' : 'Habis'}
                            </p>
                         </div>
                      </div>
                      <button 
                        onClick={() => setFormData(prev => ({ ...prev, isAvailable: !prev.isAvailable }))}
                        className={`w-12 h-6 rounded-full relative transition-all ${formData.isAvailable ? 'bg-indigo-600' : 'bg-rose-500'}`}
                      >
                         <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${formData.isAvailable ? 'right-1' : 'left-1'}`} />
                      </button>
                   </div>
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="p-8 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-4">
              <button 
                onClick={onClose}
                className="px-6 py-3.5 text-slate-500 text-xs font-black uppercase tracking-widest hover:text-slate-700 transition-all"
              >
                Batal
              </button>
              <button 
                onClick={() => handleSubmit()}
                className="px-10 py-3.5 bg-brand-900 text-white rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-brand-950 transition-all shadow-xl shadow-brand-900/20 flex items-center gap-2"
              >
                <Save size={16} />
                Simpan Produk
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ProductFormModal;
