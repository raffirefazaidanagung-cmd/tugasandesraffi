import React, { useState, useMemo } from 'react';
import { 
  Truck, 
  Search, 
  Plus, 
  Star, 
  ChevronRight, 
  ShoppingCart, 
  Trash2, 
  Package, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  TrendingDown,
  ChevronDown,
  Info,
  Barcode
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { useStore } from '../context/StoreContext';

const Suppliers = () => {
  const { t } = useLanguage();
  const { suppliers, purchaseOrders, inventory } = useStore();
  const [activeTab, setActiveTab] = useState('Daftar Supplier');
  const [selectedSupplier, setSelectedSupplier] = useState(suppliers[0]?.id || 1);
  
  const tabs = ['Daftar Supplier', 'Purchase Order', 'Penerimaan Barang', 'Hutang Supplier'];

  const stats = [
    {
      title: 'TOTAL HUTANG',
      amount: 'Rp12.450.000',
      trend: '8% dari bulan lalu',
      trendIcon: TrendingDown,
      color: 'bg-white text-slate-900 border-slate-100',
      accent: 'text-rose-500'
    },
    {
      title: 'JATUH TEMPO (7 HARI)',
      amount: 'Rp4.200.000',
      desc: '3 Supplier Menunggu',
      icon: Clock,
      color: 'bg-white text-slate-900 border-slate-100',
      accent: 'text-brand-600'
    },
    {
      title: 'CASH AVAILABILITY',
      amount: 'Rp45.800.000',
      desc: 'Safe to pay all debts',
      icon: CheckCircle2,
      color: 'bg-brand-900 text-white border-brand-800',
      accent: 'text-brand-300'
    }
  ];

  const cart = [
    { name: 'Minyak Goreng 2L', price: 145000, qty: 10, total: 1450000 },
    { name: 'Gula Pasir 1kg', price: 14000, qty: 50, total: 700000 }
  ];

  const subtotal = cart.reduce((sum, item) => sum + item.total, 0);
  const tax = subtotal * 0.11;
  const total = subtotal + tax;

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-10">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Supplier & Pembelian</h1>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-3 bg-white text-slate-400 hover:text-brand-600 rounded-2xl border border-slate-100 shadow-sm transition-all shadow-slate-200/50">
            <Search size={22} />
          </button>
          <button className="p-3 bg-white text-slate-400 hover:text-brand-600 rounded-2xl border border-slate-100 shadow-sm transition-all shadow-slate-200/50 relative">
            <Clock size={22} />
            <span className="absolute top-3 right-3 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 p-1.5 bg-white border border-slate-100 rounded-[2rem] w-fit shadow-sm">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-8 py-4 text-sm font-bold tracking-tight rounded-[1.5rem] transition-all whitespace-nowrap ${
              activeTab === tab 
                ? 'bg-slate-50 text-brand-600 shadow-inner' 
                : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
           key={activeTab}
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           exit={{ opacity: 0, y: -20 }}
           className="space-y-8"
        >
          {/* Top Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className={`${stat.color} p-8 rounded-[2.5rem] border shadow-sm relative overflow-hidden group hover:border-brand-100 transition-all cursor-pointer`}
              >
                <div className="relative z-10 flex flex-col justify-between h-full">
                  <p className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-8">{stat.title}</p>
                  <h4 className="text-3xl font-black tracking-tight mb-2">{stat.amount}</h4>
                  <div className="flex items-center gap-2 mt-4 text-xs font-bold opacity-80">
                    {stat.trendIcon && <stat.trendIcon size={14} className={stat.accent} />}
                    {stat.icon && <stat.icon size={14} className={stat.accent} />}
                    <span className={stat.accent}>{stat.trend || stat.desc}</span>
                  </div>
                </div>
                {i === 2 && (
                   <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-3xl opacity-50" />
                )}
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Main Content Column */}
            <div className="lg:col-span-8 space-y-8">
              {activeTab === 'Daftar Supplier' && (
                <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden">
                  <div className="p-8 border-b border-slate-50 flex items-center justify-between">
                    <h3 className="text-2xl font-black text-slate-900 tracking-tight">Daftar Supplier</h3>
                    <button className="flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-emerald-700 transition-all shadow-lg active:scale-95">
                      <Plus size={18} />
                      Tambah Supplier
                    </button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[600px]">
                      <thead>
                        <tr className="bg-slate-50/20">
                          <th className="px-8 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Nama Supplier</th>
                          <th className="px-8 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Rating</th>
                          <th className="px-8 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Sisa Hutang</th>
                          <th className="px-8 py-5 text-right text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50">
                        {suppliers.map((supplier) => (
                          <tr key={supplier.id} className="group hover:bg-slate-50/50 transition-all cursor-pointer">
                            <td className="px-8 py-6">
                              <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center font-bold text-slate-400 group-hover:bg-brand-50 group-hover:text-brand-600 transition-all">
                                  {supplier.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                                </div>
                                <div>
                                  <p className="font-bold text-slate-900 tracking-tight">{supplier.name}</p>
                                  <p className="text-[10px] text-slate-500 font-medium">{supplier.category}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-8 py-6">
                              <div className="flex justify-center gap-0.5">
                                {Array.from({ length: 5 }).map((_, i) => (
                                  <Star 
                                    key={i} 
                                    size={14} 
                                    className={i < supplier.rating ? 'fill-orange-400 text-orange-400' : 'text-slate-200'} 
                                  />
                                ))}
                              </div>
                            </td>
                            <td className="px-8 py-6 font-bold text-slate-900">
                               Rp {supplier.debt.toLocaleString('id-ID')}
                            </td>
                            <td className="px-8 py-6 text-right">
                               <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                                 supplier.status === 'Lancar' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
                               }`}>
                                  {supplier.status}
                               </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="p-6 text-center border-t border-slate-50">
                    <button className="text-xs font-black uppercase tracking-widest text-slate-400 hover:text-brand-600 transition-all">
                      Lihat Semua Supplier
                    </button>
                  </div>
                </div>
              )}

              {activeTab === 'Purchase Order' && (
                <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm p-10">
                   <h3 className="text-2xl font-black text-slate-900 tracking-tight mb-8">Riwayat Purchase Order</h3>
                   <div className="space-y-4">
                      {purchaseOrders.map(po => (
                        <div key={po.id} className="p-6 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between group hover:bg-white hover:shadow-xl transition-all">
                           <div className="flex items-center gap-6">
                              <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center text-brand-600 shadow-sm">
                                 <Package size={24} />
                              </div>
                              <div>
                                 <p className="text-sm font-black text-slate-900 tracking-tight">{po.id}</p>
                                 <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">
                                    {suppliers.find(s => s.id === po.supplierId)?.name} • {new Date(po.timestamp).toLocaleDateString()}
                                 </p>
                              </div>
                           </div>
                           <div className="text-right">
                              <p className="text-lg font-black text-slate-900">Rp {po.total.toLocaleString('id-ID')}</p>
                              <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mt-2 block w-fit ml-auto ${
                                po.status === 'Dikirim' ? 'bg-emerald-50 text-emerald-600' :
                                po.status === 'Draft' ? 'bg-slate-200 text-slate-500' :
                                'bg-brand-50 text-brand-600'
                              }`}>
                                {po.status}
                              </span>
                           </div>
                        </div>
                      ))}
                   </div>
                </div>
              )}

              {activeTab === 'Penerimaan Barang' && (
                <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm p-10">
                   {/* I'll keep the reception confirmation here as shown in the bottom of the image */}
                   <div className="flex flex-col h-full justify-center items-center py-20 text-center space-y-6">
                      <div className="w-24 h-24 bg-brand-50 text-brand-600 rounded-[2rem] flex items-center justify-center">
                         <Barcode size={48} />
                      </div>
                      <div>
                        <h3 className="text-2xl font-black text-slate-900 tracking-tight">Menunggu Scan Barcode</h3>
                        <p className="text-slate-500 mt-2 font-medium">Scan tanda terima atau barcode produk untuk konfirmasi stok</p>
                      </div>
                      <button className="px-8 py-4 bg-brand-900 text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-brand-950 transition-all">
                        Masukkan Kode Manual
                      </button>
                   </div>
                </div>
              )}

              {activeTab === 'Hutang Supplier' && (
                <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm p-10">
                   <h3 className="text-2xl font-black text-slate-900 tracking-tight mb-8">Ringkasan Hutang</h3>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {suppliers.filter(s => s.debt > 0).map(s => (
                        <div key={s.id} className="p-8 bg-rose-50/30 border border-rose-100 rounded-[2rem] space-y-4">
                           <div className="flex items-center justify-between">
                              <h4 className="text-lg font-black text-slate-900">{s.name}</h4>
                              <AlertCircle size={20} className="text-rose-500" />
                           </div>
                           <div>
                              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Hutang</p>
                              <p className="text-2xl font-black text-rose-600">Rp {s.debt.toLocaleString('id-ID')}</p>
                           </div>
                           <button className="w-full py-3 bg-white border border-rose-100 text-rose-600 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-rose-500 hover:text-white transition-all">
                              Bayar Sekarang
                           </button>
                        </div>
                      ))}
                   </div>
                </div>
              )}

              {/* Bottom Section (Always visible as it's part of the design flow in the image) */}
              {activeTab === 'Daftar Supplier' && (
                <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm p-10">
                  <div className="flex items-center gap-6 mb-10">
                    <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-[1.5rem] flex items-center justify-center border border-emerald-100">
                      <Package size={32} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-black text-slate-900 tracking-tight leading-none">Konfirmasi Penerimaan Barang</h3>
                      <p className="text-slate-500 mt-2 font-medium">Verifikasi jumlah dan nomor batch untuk stok inventori</p>
                    </div>
                    <div className="ml-auto w-1/3 relative">
                      <Barcode className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input 
                        type="text" 
                        placeholder="Scan PO atau Barcode..."
                        className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm focus:bg-white transition-all outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                    {[
                      { id: 'PO-2023-0822', name: 'Gula Pasir Kristal 50kg', ordered: 10, unit: 'Karung' },
                      { id: 'PO-2023-0822', name: 'Terigu Segitiga Biru 25kg', ordered: 5, unit: 'Karung' }
                    ].map((item, i) => (
                      <div key={i} className="p-8 bg-slate-50/50 border border-slate-100 rounded-[2rem] space-y-6">
                          <div className="flex items-center justify-between">
                            <span className="px-4 py-1 bg-emerald-50 text-emerald-600 rounded-lg text-[10px] font-black uppercase tracking-widest border border-emerald-100">
                                {item.id}
                            </span>
                            <Info size={16} className="text-slate-300 cursor-pointer hover:text-brand-600 transition-colors" />
                          </div>
                          <h4 className="text-lg font-black text-slate-900 tracking-tight">{item.name}</h4>
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                            Dipesan: <span className="text-slate-900">{item.ordered} {item.unit}</span>
                          </p>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Diterima</label>
                                <input 
                                  type="text"
                                  defaultValue={item.ordered}
                                  className="w-full px-5 py-3 bg-white border border-slate-100 rounded-xl text-sm font-bold shadow-sm outline-none"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">No. Batch</label>
                                <input 
                                  type="text"
                                  placeholder="BATCH-XXXXX"
                                  className="w-full px-5 py-3 bg-white border border-slate-100 rounded-xl text-sm font-bold shadow-sm outline-none"
                                />
                            </div>
                          </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-end gap-4">
                    <button className="px-10 py-4 border-2 border-slate-100 text-slate-400 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-slate-50 transition-all">
                      Batal
                    </button>
                    <button className="px-10 py-4 bg-emerald-600 text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-900/20 active:scale-95">
                      Selesaikan Penerimaan
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar Column (Always visible as per the design in the image) */}
            <div className="lg:col-span-4 space-y-8">
              {/* Purchase Order Baru Card */}
              <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm p-8 sticky top-28">
                <div className="flex items-center gap-4 mb-10">
                   <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center">
                     <ShoppingCart size={24} />
                   </div>
                   <h3 className="text-xl font-black text-slate-900 tracking-tight">Purchase Order Baru</h3>
                </div>

                <div className="space-y-6 mb-10">
                   <div className="space-y-3">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Pilih Supplier</label>
                      <div className="relative group cursor-pointer">
                         <div className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold text-slate-900 flex items-center justify-between group-hover:bg-white group-hover:border-brand-500 transition-all shadow-sm">
                            PT Makmur Sejahtera
                            <ChevronDown size={18} className="text-slate-400" />
                         </div>
                      </div>
                   </div>

                   <div className="p-6 bg-brand-50/50 rounded-3xl border border-brand-100/50 space-y-4">
                      <div className="flex items-center justify-between text-[10px] font-black text-brand-600 uppercase tracking-widest px-1">
                         <span>Daftar Item</span>
                      </div>
                      <div className="space-y-3">
                         {cart.map((item, i) => (
                           <div key={i} className="flex items-center justify-between bg-white p-4 rounded-2xl border border-brand-100 shadow-sm shadow-brand-500/5 relative group">
                              <div>
                                 <p className="text-sm font-black text-slate-900 tracking-tight">{item.name}</p>
                                 <p className="text-[10px] font-medium text-slate-400 mt-0.5">{item.qty} Karton x Rp{item.price.toLocaleString('id-ID')}</p>
                              </div>
                              <div className="text-right">
                                <p className="text-sm font-black text-slate-900">{(item.total / 1000000).toFixed(2)}M</p>
                              </div>
                           </div>
                         ))}
                      </div>
                      <button className="w-full py-4 border-2 border-dashed border-brand-200 rounded-2xl text-[10px] font-black text-brand-500 uppercase tracking-widest hover:bg-white hover:border-brand-400 transition-all flex items-center justify-center gap-2">
                        <Plus size={14} />
                        Tambah Item
                      </button>
                   </div>
                </div>

                <div className="space-y-4 pt-10 border-t border-slate-50">
                   <div className="flex items-center justify-between text-sm font-bold text-slate-400">
                      <span>Subtotal</span>
                      <span className="text-slate-900 font-black">Rp{subtotal.toLocaleString('id-ID')}</span>
                   </div>
                   <div className="flex items-center justify-between text-sm font-bold text-slate-400">
                      <span>Pajak (11%)</span>
                      <span className="text-slate-900 font-black">Rp{tax.toLocaleString('id-ID')}</span>
                   </div>
                   <div className="flex items-center justify-between pt-4">
                      <p className="font-black text-slate-900">Total Pembelian</p>
                      <p className="text-2xl font-black text-emerald-600 tracking-tighter">Rp{total.toLocaleString('id-ID')}</p>
                   </div>
                   <button className="w-full py-5 bg-emerald-800 text-white rounded-2xl font-black text-sm uppercase tracking-[0.1em] hover:bg-emerald-900 shadow-2xl shadow-emerald-900/30 transition-all active:scale-[0.98] mt-6">
                      Buat Pesanan
                   </button>
                </div>

                {/* Tracking section moved into sidebar but lower or separate card */}
              </div>

              {/* Tracking Pesanan Card */}
              <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm p-8 overflow-hidden relative group">
                <div className="flex items-center justify-between mb-10">
                   <h3 className="text-xl font-black text-slate-900 tracking-tight">Tracking Pesanan</h3>
                   <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
                      <Truck size={20} />
                   </div>
                </div>

                <div className="space-y-10 relative">
                   <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-slate-100" />
                   
                   {purchaseOrders.map((po, i) => {
                     const supplier = suppliers.find(s => s.id === po.supplierId);
                     return (
                       <div key={po.id} className="flex gap-6 relative">
                          <div className={`w-6 h-6 rounded-full border-4 border-white shadow-md z-10 shrink-0 ${
                            po.status === 'Dikirim' ? 'bg-emerald-500' :
                            po.status === 'Draft' ? 'bg-slate-300' :
                            'bg-emerald-600'
                          }`} />
                          <div className="flex-1 -mt-1 group cursor-pointer">
                             <div className="flex items-center justify-between mb-1">
                                <h4 className="text-sm font-black text-slate-900 tracking-tight">{po.id}</h4>
                                <span className={`px-2 py-0.5 rounded-lg text-[8px] font-black uppercase tracking-widest ${
                                  po.status === 'Dikirim' ? 'bg-emerald-50 text-emerald-600' :
                                  po.status === 'Draft' ? 'bg-slate-100 text-slate-500' :
                                  'bg-emerald-50 text-emerald-600'
                                }`}>
                                  {po.status}
                                </span>
                             </div>
                             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{supplier?.name}</p>
                             {po.status === 'Dikirim' && (
                               <p className="text-[10px] font-bold text-emerald-600 mt-2 flex items-center gap-2">
                                 <Clock size={12} />
                                 Estimasi tiba: Besok, 09:00 AM
                               </p>
                             )}
                          </div>
                       </div>
                     )
                   })}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default Suppliers;
