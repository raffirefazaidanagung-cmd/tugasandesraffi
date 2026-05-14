import React, { useState, useMemo } from 'react';
import { 
  Package, 
  Search, 
  Plus, 
  ArrowUpDown, 
  MoreVertical, 
  AlertCircle,
  Filter,
  Download,
  Edit,
  Trash,
  X,
  LayoutGrid,
  Box,
  CheckCircle2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

import { useStore } from '../context/StoreContext';
import { InventoryItem } from '../types';

const StatusBadge = ({ status }: { status: string }) => {
  const styles: any = {
    'In Stock': 'bg-emerald-50 text-emerald-600 border-emerald-100',
    'Low Stock': 'bg-amber-50 text-amber-600 border-amber-100',
    'Critical': 'bg-rose-50 text-rose-600 border-rose-100',
  };

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-bold border ${styles[status]}`}>
      {status}
    </span>
  );
};

const Inventory = () => {
  const { inventory, updateInventory, addInventoryItem, removeInventoryItem, products, updateProduct, companyProfile } = useStore();
  const [searchQuery, setSearchQuery] = React.useState('');
  const [activeTab, setActiveTab] = useState<'Raw' | 'POS'>('Raw');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showToast, setShowToast] = useState<{show: boolean, msg: string}>({show: false, msg: ''});

  const triggerToast = (msg: string) => {
    setShowToast({ show: true, msg });
    setTimeout(() => setShowToast({ show: false, msg: '' }), 3000);
  };

  // Map products to inventory-like format for the POS tab
  const posInventoryItems = useMemo(() => {
    return products.map(p => {
      const status = p.stock <= 0 ? 'Critical' : p.stock <= p.minStock ? 'Low Stock' : 'In Stock';
      return {
        id: p.id,
        name: p.name,
        category: p.category,
        stock: p.stock,
        unit: p.unit,
        price: p.costPrice,
        status: status as any
      };
    });
  }, [products]);

  const currentInventory = activeTab === 'Raw' ? inventory : posInventoryItems;

  const filteredInventory = currentInventory.filter(item => 
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    String(item.category).toLowerCase().includes(searchQuery.toLowerCase())
  );

  const lowStockCount = currentInventory.filter(item => item.status !== 'In Stock').length;
  const lowStockItems = lowStockCount; // For backward compatibility in this file

  // Form state
  const [newItem, setNewItem] = useState({
    name: '',
    category: 'Raw Material',
    stock: '',
    unit: 'pcs',
    price: ''
  });

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    const stockNum = Number(newItem.stock);
    const item: InventoryItem = {
      id: Date.now(),
      name: newItem.name,
      category: newItem.category,
      stock: stockNum,
      unit: newItem.unit,
      price: Number(newItem.price),
      status: stockNum <= 2 ? 'Critical' : stockNum <= 5 ? 'Low Stock' : 'In Stock'
    };

    setTimeout(() => {
      addInventoryItem(item);
      setIsModalOpen(false);
      setNewItem({ name: '', category: 'Raw Material', stock: '', unit: 'pcs', price: '' });
      setLoading(false);
    }, 500);
  };

  const exportPDF = () => {
    const doc = new jsPDF();
    
    // Header
    doc.setFontSize(20);
    doc.setTextColor(16, 185, 129); // brand-500
    doc.text('Laporan Inventori - Toko Berkah', 14, 22);
    
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(`Dicetak pada: ${new Date().toLocaleString()}`, 14, 30);

    // Summary
    doc.setFontSize(14);
    doc.setTextColor(0);
    doc.text('Ringkasan Stok', 14, 45);
    
    const summaryData = [
      ['Total Jenis Item', inventory.length.toString()],
      ['Item Stok Menipis', lowStockItems.toString()],
      ['Status Sistem', 'Live Sync Active']
    ];

    autoTable(doc, {
      startY: 50,
      head: [['Metric', 'Status']],
      body: summaryData,
      theme: 'grid',
      headStyles: { fillColor: [16, 185, 129] }
    });

    // Inventory Table
    const lastY = (doc as any).lastAutoTable.finalY;
    doc.text('Daftar Inventori Lengkap', 14, lastY + 15);
    
    const tableData = inventory.map(item => [
      item.name,
      item.category,
      `${item.stock} ${item.unit}`,
      `Rp ${item.price.toLocaleString()}`,
      item.status
    ]);

    autoTable(doc, {
      startY: lastY + 20,
      head: [['Nama Item', 'Kategori', 'Stok', 'Harga/Unit', 'Status']],
      body: tableData,
      theme: 'striped',
      headStyles: { fillColor: [30, 41, 59] } // slate-800
    });

    doc.save(`Inventori_TokoBerkah_${new Date().toISOString().split('T')[0]}.pdf`);
  };

  const handleAdjustStock = (id: string | number, current: number) => {
    const amount = prompt('Masukkan jumlah stok baru:', current.toString());
    if (amount !== null && !isNaN(Number(amount))) {
      if (activeTab === 'Raw') {
        updateInventory(id as number, Number(amount));
      } else {
        updateProduct(id as string, { stock: Number(amount) });
        triggerToast('Stok menu berhasil diperbarui');
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Manajemen Inventori</h1>
          <p className="text-slate-500 mt-1">Pantau stok bahan baku dan aset toko Anda.</p>
        </div>

        <div className="flex bg-slate-100 p-1 rounded-xl">
           <button 
            onClick={() => setActiveTab('Raw')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'Raw' ? 'bg-white text-brand-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
           >
             <Box size={14} />
             Bahan Baku
           </button>
           <button 
            onClick={() => setActiveTab('POS')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'POS' ? 'bg-white text-brand-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
           >
             <LayoutGrid size={14} />
             Menu Kasir
           </button>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={exportPDF}
            className="p-2.5 rounded-xl border border-slate-200 bg-white text-slate-500 hover:bg-slate-50 transition-colors"
            title="Export PDF"
          >
            <Download size={20} />
          </button>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="px-5 py-2.5 rounded-xl bg-brand-600 text-white font-semibold text-sm hover:bg-brand-700 shadow-lg shadow-brand-100 transition-all flex items-center gap-2"
          >
            <Plus size={18} />
            Tambah Produk
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-[2.5rem] shadow-2xl overflow-hidden"
            >
              <div className="p-8">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-brand-50 text-brand-600 rounded-2xl flex items-center justify-center">
                      <Plus size={24} />
                    </div>
                    <div>
                      <h2 className="text-xl font-black text-slate-900 tracking-tight">Tambah Produk Baru</h2>
                      <p className="text-sm text-slate-500 font-medium">Lengkapi data stok barang anda</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setIsModalOpen(false)}
                    className="w-10 h-10 rounded-xl bg-slate-50 text-slate-400 flex items-center justify-center hover:bg-slate-100 hover:text-slate-600 transition-all"
                  >
                    <X size={20} />
                  </button>
                </div>

                <form onSubmit={handleAddItem} className="space-y-6">
                  <div className="grid grid-cols-1 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-black text-slate-400 uppercase tracking-widest pl-1">Nama Produk</label>
                      <input 
                        required
                        type="text" 
                        value={newItem.name}
                        onChange={(e) => setNewItem({...newItem, name: e.target.value})}
                        placeholder="Contoh: Kopi Toraja 1kg"
                        className="w-full px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-semibold focus:bg-white focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all outline-none"
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest pl-1">Kategori</label>
                        <select 
                          value={newItem.category}
                          onChange={(e) => setNewItem({...newItem, category: e.target.value})}
                          className="w-full px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-semibold focus:bg-white focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all outline-none appearance-none"
                        >
                          <option value="Raw Material">Raw Material</option>
                          <option value="Packaging">Packaging</option>
                          <option value="Supplies">Supplies</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest pl-1">Unit</label>
                        <input 
                          required
                          type="text" 
                          value={newItem.unit}
                          onChange={(e) => setNewItem({...newItem, unit: e.target.value})}
                          placeholder="pcs, kg, box"
                          className="w-full px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-semibold focus:bg-white focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest pl-1">Stok Awal</label>
                        <input 
                          required
                          type="number" 
                          value={newItem.stock}
                          onChange={(e) => setNewItem({...newItem, stock: e.target.value})}
                          placeholder="0"
                          className="w-full px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-semibold focus:bg-white focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all outline-none"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest pl-1">Harga Beli / Unit</label>
                        <input 
                          required
                          type="number" 
                          value={newItem.price}
                          onChange={(e) => setNewItem({...newItem, price: e.target.value})}
                          placeholder="Rp 0"
                          className="w-full px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-semibold focus:bg-white focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 flex gap-3">
                    <button 
                      type="button"
                      onClick={() => setIsModalOpen(false)}
                      className="flex-1 py-4 bg-slate-50 text-slate-500 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-100 transition-all"
                    >
                      Batal
                    </button>
                    <button 
                      disabled={loading}
                      type="submit"
                      className="flex-[2] py-4 bg-brand-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-brand-700 shadow-xl shadow-brand-200 transition-all flex items-center justify-center gap-2 group"
                    >
                      {loading ? (
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <>
                          <Plus size={18} className="group-hover:rotate-90 transition-transform" />
                          Simpan Produk
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-brand-50 text-brand-600 rounded-xl flex items-center justify-center">
            <Package size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Total Item</p>
            <h4 className="text-xl font-bold text-slate-900">{inventory.length} Item</h4>
          </div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center">
            <AlertCircle size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Stok Menipis</p>
            <h4 className="text-xl font-bold text-slate-900">{lowStockItems} Item</h4>
          </div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
            <Download className="rotate-180" size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Pembaruan Terbaru</p>
            <h4 className="text-xl font-bold text-slate-900">Live Sync</h4>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row gap-4 justify-between items-center bg-slate-50/30">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Cari item berdasarkan nama atau kategori..." 
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-500 transition-all shadow-sm outline-none"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto">
            <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
              <Filter size={16} />
              Filter
            </button>
            <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
              <ArrowUpDown size={16} />
              Urutkan
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[800px]">
            <thead>
              <tr className="bg-slate-50/50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                <th className="px-6 py-4">Item Name</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Stock</th>
                <th className="px-6 py-4">Price / Unit</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredInventory.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center text-slate-400">
                        <Package size={20} />
                      </div>
                      <span className="font-semibold text-slate-900">{item.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className="text-sm text-slate-500">{item.category}</span>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex flex-col">
                      <span className="font-bold text-slate-900">{item.stock}</span>
                      <span className="text-xs text-slate-400 uppercase font-medium">{item.unit}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className="text-sm font-medium text-slate-900">Rp {item.price.toLocaleString('id-ID')}</span>
                  </td>
                  <td className="px-6 py-5">
                    <StatusBadge status={item.status} />
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => handleAdjustStock(item.id, item.stock)}
                        className="p-2 text-slate-400 hover:text-brand-600 hover:bg-brand-50 rounded-lg transition-all"
                      >
                        <Edit size={18} />
                      </button>
                      {activeTab === 'Raw' && (
                        <button 
                          onClick={() => {
                            if (confirm('Hapus item ini?')) removeInventoryItem(item.id as number);
                          }}
                          className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                        >
                          <Trash size={18} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-6 border-t border-slate-100 bg-slate-50/30 flex items-center justify-between">
          <p className="text-sm text-slate-500">Menampilkan 6 dari 124 item</p>
          <div className="flex items-center gap-2">
            <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-600 disabled:opacity-50">Previous</button>
            <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-600">Next</button>
          </div>
        </div>
      </div>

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

export default Inventory;
