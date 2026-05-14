import React, { useState } from 'react';
import { Plus, ReceiptText, Calendar, Filter, Trash, Search, ArrowUpCircle, ArrowDownCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useStore } from '../context/StoreContext';
import { Expense } from '../types';

export default function Accounting() {
  const { expenses, orders, purchaseOrders, addExpense, deleteExpense } = useStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [search, setSearch] = useState('');
  
  const [formData, setFormData] = useState({
    description: '',
    category: 'Operasional',
    amount: ''
  });

  const categories = [
    'Biaya Listrik & Air',
    'Gaji Karyawan',
    'Sewa Tempat',
    'Biaya Pemasaran',
    'Pajak',
    'Bahan Baku Tambahan',
    'Operasional Lainnya'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.description || formData.amount === '') return;

    addExpense({
      id: `EXP-${Date.now()}`,
      date: new Date().toISOString(),
      description: formData.description,
      category: formData.category,
      amount: Number(formData.amount)
    });
    setIsModalOpen(false);
    setFormData({ description: '', category: 'Operasional', amount: '' });
  };

  const allJournals = [
    ...expenses.map(e => ({
      id: e.id,
      date: e.date,
      description: e.description,
      category: e.category,
      debit: e.amount,
      credit: 0,
      type: 'expense'
    })),
    ...orders.map(o => ({
      id: o.id,
      date: o.timestamp,
      description: `Penjualan POS #${o.id}`,
      category: 'Pendapatan Penjualan',
      debit: 0,
      credit: o.total,
      type: 'revenue'
    })),
    ...purchaseOrders.filter(po => po.status === 'Diterima').map(po => ({
      id: po.id,
      date: po.timestamp || new Date().toISOString(),
      description: `Pembelian Stok #${po.id}`,
      category: 'Persediaan Barang',
      debit: po.total,
      credit: 0,
      type: 'purchase'
    }))
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const filteredJournals = allJournals.filter(j => 
    j.description.toLowerCase().includes(search.toLowerCase()) || 
    j.category.toLowerCase().includes(search.toLowerCase())
  );

  const totalDebit = filteredJournals.reduce((acc, curr) => acc + curr.debit, 0);
  const totalCredit = filteredJournals.reduce((acc, curr) => acc + curr.credit, 0);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <ReceiptText className="text-brand-600" />
            Jurnal Umum & Biaya Operasional
          </h1>
          <p className="text-slate-500 mt-1">Pencatatan double-entry (buku besar) dan biaya non-inventori.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-brand-600 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-brand-700 transition-all shadow-lg flex items-center gap-2"
        >
          <Plus size={20} />
          Catat Biaya
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-5">
            <div className="w-14 h-14 bg-rose-50 text-rose-500 rounded-xl flex items-center justify-center">
               <ArrowDownCircle size={28} />
            </div>
            <div>
               <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">Total Debit (Pengeluaran/Aset)</p>
               <h3 className="text-2xl font-black text-slate-900 mt-1">Rp {totalDebit.toLocaleString('id-ID')}</h3>
            </div>
         </div>
         <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-5">
            <div className="w-14 h-14 bg-emerald-50 text-emerald-500 rounded-xl flex items-center justify-center">
               <ArrowUpCircle size={28} />
            </div>
            <div>
               <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">Total Kredit (Pendapatan)</p>
               <h3 className="text-2xl font-black text-slate-900 mt-1">Rp {totalCredit.toLocaleString('id-ID')}</h3>
            </div>
         </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Cari transaksi..." 
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-brand-500/20"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 text-sm font-bold text-slate-600 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors w-full md:w-auto justify-center">
            <Filter size={18} />
            Filter
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm min-w-[800px]">
            <thead>
              <tr className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider text-xs">
                <th className="px-6 py-4">Tanggal ID</th>
                <th className="px-6 py-4">Keterangan</th>
                <th className="px-6 py-4">Akun / Kategori</th>
                <th className="px-6 py-4 text-right">Debit (Rp)</th>
                <th className="px-6 py-4 text-right">Kredit (Rp)</th>
                <th className="px-6 py-4 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredJournals.map((j) => (
                <tr key={j.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                     <p className="font-bold text-slate-900">{new Date(j.date).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })}</p>
                     <p className="text-xs text-slate-400">{j.id}</p>
                  </td>
                  <td className="px-6 py-4 font-medium text-slate-700">{j.description}</td>
                  <td className="px-6 py-4">
                    <span className="px-2.5 py-1 bg-slate-100 text-slate-600 rounded-lg text-xs font-bold border border-slate-200">
                      {j.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right font-bold text-slate-900">{j.debit > 0 ? j.debit.toLocaleString('id-ID') : '-'}</td>
                  <td className="px-6 py-4 text-right font-medium text-slate-500">{j.credit > 0 ? j.credit.toLocaleString('id-ID') : '-'}</td>
                  <td className="px-6 py-4 text-center">
                    {j.type === 'expense' && (
                      <button 
                        onClick={() => deleteExpense(j.id)}
                        className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                      >
                        <Trash size={18} />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {filteredJournals.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-slate-500">
                    Belum ada catatan biaya.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl shadow-xl w-full max-w-lg overflow-hidden"
            >
              <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <h3 className="text-xl font-bold text-slate-900">Catat Pengeluaran Baru</h3>
                <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600 p-2 hover:bg-white rounded-xl transition-all">
                  <Trash size={20} className="opacity-0" />
                  <div className="absolute top-6 right-6">✕</div>
                </button>
              </div>
              
              <form onSubmit={handleSubmit} className="p-6 space-y-5">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Keterangan Biaya</label>
                  <input 
                    type="text" 
                    required
                    value={formData.description}
                    onChange={e => setFormData({...formData, description: e.target.value})}
                    placeholder="Contoh: Bayar Listrik Token PLN"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-brand-500 outline-none transition-all text-sm"
                  />
                </div>
                
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Pilih Kategori (Akun)</label>
                  <select
                    value={formData.category}
                    onChange={e => setFormData({...formData, category: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-brand-500 outline-none transition-all text-sm appearance-none"
                  >
                    {categories.map((cat, i) => (
                      <option key={i} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Jumlah Total (Rp)</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">Rp</span>
                    <input 
                      type="number" 
                      required
                      value={formData.amount}
                      onChange={e => setFormData({...formData, amount: e.target.value})}
                      placeholder="0"
                      className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-brand-500 outline-none transition-all text-sm font-bold text-slate-900"
                    />
                  </div>
                </div>

                <div className="pt-4 flex gap-3">
                  <button 
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 px-4 py-3 text-slate-600 font-bold bg-slate-100 rounded-xl hover:bg-slate-200 transition-colors"
                  >
                    Batal
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 px-4 py-3 text-white font-bold bg-brand-600 rounded-xl hover:bg-brand-700 transition-colors shadow-lg shadow-brand-500/30"
                  >
                    Simpan Biaya
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
