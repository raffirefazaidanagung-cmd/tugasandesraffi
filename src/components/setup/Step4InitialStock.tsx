import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Trash, Package } from 'lucide-react';
import { InventoryItem } from '../../types';

interface Step4Props {
  data: InventoryItem[];
  onChange: (data: InventoryItem[]) => void;
}

export const Step4InitialStock: React.FC<Step4Props> = ({ data, onChange }) => {
  const addItem = () => {
    onChange([
      ...data, 
      { id: Date.now(), name: '', category: 'Raw Material', stock: 0, unit: 'pcs', price: 0, status: 'In Stock' }
    ]);
  };

  const removeItem = (index: number) => {
    const newData = [...data];
    newData.splice(index, 1);
    onChange(newData);
  };

  const updateItem = (index: number, field: keyof InventoryItem, value: any) => {
    const newData = [...data];
    newData[index] = { ...newData[index], [field]: value };
    onChange(newData);
  };

  const totalValue = data.reduce((acc, item) => acc + ((item.stock || 0) * (item.price || 0)), 0);

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <h2 className="text-2xl font-black text-slate-900 tracking-tight">Stok Awal Inventori</h2>
        <p className="text-slate-500">Masukkan bahan baku atau produk yang saat ini ada di toko Anda.</p>
      </div>

      <div className="bg-white border text-center p-6 rounded-2xl shadow-sm mb-6 flex justify-between items-center text-left">
          <div className="flex items-center gap-4">
             <div className="w-12 h-12 bg-brand-50 text-brand-600 rounded-full flex items-center justify-center">
               <Package size={24} />
             </div>
             <div>
                <p className="font-bold text-slate-900 text-sm uppercase tracking-widest">Total Nilai Stok</p>
                <p className="text-slate-500 text-xs mt-1">{data.length} Item terdaftar</p>
             </div>
          </div>
          <p className="text-2xl font-black text-slate-900">Rp {totalValue.toLocaleString('id-ID')}</p>
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden max-h-[40vh] overflow-y-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-100 text-xs font-bold text-slate-500 uppercase tracking-widest sticky top-0 z-10 hidden md:table-header-group">
            <tr>
              <th className="px-4 py-3">Nama Item</th>
              <th className="px-4 py-3">Kategori</th>
              <th className="px-4 py-3 w-24">Stok</th>
              <th className="px-4 py-3 w-28">Satuan</th>
              <th className="px-4 py-3">Harga Beli/Unit</th>
              <th className="px-4 py-3 w-16 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            <AnimatePresence>
              {data.map((item, index) => (
                <motion.tr 
                  key={item.id}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="flex flex-col md:table-row bg-white p-4 md:p-0 border-b md:border-b-0 last:border-0 hover:bg-slate-50 transition-colors"
                >
                  <td className="px-4 py-2">
                    <input 
                      type="text" 
                      placeholder="Nama Item"
                      value={item.name}
                      onChange={(e) => updateItem(index, 'name', e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:border-brand-500 outline-none"
                    />
                  </td>
                  <td className="px-4 py-2">
                    <select
                      value={item.category}
                      onChange={(e) => updateItem(index, 'category', e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:border-brand-500 outline-none"
                    >
                      <option value="Raw Material">Raw Material</option>
                      <option value="Packaging">Packaging</option>
                      <option value="Finished Goods">Finished Goods</option>
                    </select>
                  </td>
                  <td className="px-4 py-2">
                    <input 
                      type="number" 
                      placeholder="0"
                      value={item.stock || ''}
                      onChange={(e) => updateItem(index, 'stock', Number(e.target.value))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:border-brand-500 outline-none"
                    />
                  </td>
                  <td className="px-4 py-2">
                    <input 
                      type="text" 
                      placeholder="pcs"
                      value={item.unit}
                      onChange={(e) => updateItem(index, 'unit', e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:border-brand-500 outline-none"
                    />
                  </td>
                  <td className="px-4 py-2">
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-xs">Rp</span>
                      <input 
                        type="number" 
                        placeholder="0"
                        value={item.price || ''}
                        onChange={(e) => updateItem(index, 'price', Number(e.target.value))}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-8 pr-3 py-2 text-sm focus:border-brand-500 outline-none"
                      />
                    </div>
                  </td>
                  <td className="px-4 py-2 text-center flex justify-end md:table-cell">
                    <button 
                      onClick={() => removeItem(index)}
                      className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                    >
                      <Trash size={18} />
                    </button>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
            {data.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-slate-500 text-sm">
                  Belum ada item inventori awal. Tambahkan item pertama Anda.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <button 
        onClick={addItem}
        className="w-full py-4 border-2 border-dashed border-slate-200 text-slate-500 rounded-2xl hover:border-brand-500 hover:text-brand-600 transition-all font-bold text-sm flex items-center justify-center gap-2"
      >
        <Plus size={18} />
        Tambah Item Inventori
      </button>

    </motion.div>
  );
};
