import React, { useState, useMemo } from 'react';
import { 
  Landmark, 
  AlertCircle, 
  FileText, 
  Wallet, 
  Users, 
  ChevronLeft, 
  ChevronRight, 
  Calculator, 
  Info,
  Calendar as CalendarIcon,
  CheckCircle2,
  TrendingDown,
  Loader2,
  Copy
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { useStore } from '../context/StoreContext';

const Tax = () => {
  const { t } = useLanguage();
  const { orders, employees, companyProfile } = useStore();
  const [activeTab, setActiveTab] = useState('Ringkasan');
  const [calculatorAmount, setCalculatorAmount] = useState('150000000');
  const [isReporting, setIsReporting] = useState(false);
  const [reportSuccess, setReportSuccess] = useState(false);
  const [billingCode, setBillingCode] = useState<string | null>(null);
  const [isGeneratingBilling, setIsGeneratingBilling] = useState(false);

  const tabs = ['Ringkasan', 'Kalkulator', 'Kalender', 'Riwayat'];

  // Calculations based on real data
  const totalOmzet = useMemo(() => orders.reduce((sum, order) => sum + order.total, 0), [orders]);
  
  const pphFinal = totalOmzet * (companyProfile.pphFinalPct / 100);
  const ppnEstimasi = totalOmzet * (companyProfile.defaultTaxPct / 100);
  const pph21Estimasi = employees.length * 75000; // Simulated average PPh21 per employee

  const taxStats = [
    {
      title: 'Estimasi PPN Terutang',
      amount: `Rp ${ppnEstimasi.toLocaleString('id-ID')}`,
      badge: `PPN ${companyProfile.defaultTaxPct}%`,
      badgeColor: 'bg-emerald-100 text-emerald-600',
      details: [
        { label: 'KELUARAN', value: `Rp ${(totalOmzet / 1000000).toFixed(1)}M` },
        { label: 'NPWP TOKO', value: companyProfile.npwp }
      ],
      icon: FileText
    },
    {
      title: 'Pajak Omzet UMKM',
      amount: `Rp ${pphFinal.toLocaleString('id-ID')}`,
      badge: `PPh Final ${companyProfile.pphFinalPct}%`,
      badgeColor: 'bg-emerald-500 text-white',
      desc: `Berdasarkan omzet Rp ${totalOmzet.toLocaleString('id-ID')}`,
      icon: Wallet
    },
    {
      title: 'Potongan Gaji Karyawan',
      amount: `Rp ${pph21Estimasi.toLocaleString('id-ID')}`,
      badge: 'PPh 21',
      badgeColor: 'bg-indigo-100 text-indigo-600',
      desc: `${employees.length} Karyawan Terdaftar`,
      icon: Users
    }
  ];

  const calendarItems = [
    { day: 10, label: 'Batas setor PPh 21', status: 'Selesai' },
    { day: 15, label: 'Batas setor PPN', status: 'Mendatang' },
    { day: 31, label: 'Batas lapor SPT Masa', status: 'Mendatang' }
  ];

  const handleReport = () => {
    setIsReporting(true);
    setTimeout(() => {
      setIsReporting(false);
      setReportSuccess(true);
      setTimeout(() => setReportSuccess(false), 5000);
    }, 2000);
  };

  const handleGenerateBilling = () => {
    setIsGeneratingBilling(true);
    setTimeout(() => {
      const code = Math.random().toString(36).substring(2, 10).toUpperCase();
      setBillingCode(`IDN-${code}`);
      setIsGeneratingBilling(false);
    }, 1500);
  };

  const currentMonth = new Date().toLocaleString('id-ID', { month: 'long', year: 'numeric' });

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight leading-none">Pajak Otomatis</h1>
          <p className="text-slate-500 mt-2 font-medium">Kelola kewajiban pajak UMKM Anda</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-4 py-2 bg-emerald-50 text-emerald-600 rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2 border border-emerald-100">
            <CheckCircle2 size={14} />
            Kepatuhan 100%
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center border-b border-slate-100 mb-6 overflow-x-auto scrollbar-none">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-8 py-4 text-sm font-bold tracking-tight transition-all relative whitespace-nowrap ${
              activeTab === tab ? 'text-brand-600' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            {tab}
            {activeTab === tab && (
              <motion.div 
                layoutId="tab-indicator"
                className="absolute bottom-0 left-0 right-0 h-1 bg-brand-600 rounded-t-full"
              />
            )}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'Ringkasan' && (
          <motion.div
            key="ringkasan"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-8"
          >
            {/* Main Banner */}
            <motion.div 
              className={`relative overflow-hidden ${reportSuccess ? 'bg-emerald-600' : 'bg-brand-900'} rounded-[2.5rem] p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl transition-colors duration-500`}
            >
              <div className="flex items-center gap-6 relative z-10">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-xl rounded-[1.5rem] flex items-center justify-center border border-white/20">
                  {reportSuccess ? <CheckCircle2 size={32} /> : <AlertCircle size={32} className="text-brand-100" />}
                </div>
                <div>
                  <h3 className="text-2xl font-black tracking-tight leading-none">
                    {reportSuccess ? 'Laporan Terkirim!' : 'Lapor PPN Masa Desember'}
                  </h3>
                  <p className="text-brand-100 mt-2 font-medium">
                    {reportSuccess ? 'Terima kasih telah mematuhi aturan perpajakan.' : 'Batas waktu pelaporan dalam 5 hari lagi (31 Jan 2024).'}
                  </p>
                </div>
              </div>
              <button 
                onClick={handleReport}
                disabled={isReporting || reportSuccess}
                className={`px-8 py-4 ${reportSuccess ? 'bg-emerald-500' : 'bg-white text-brand-900'} rounded-2xl font-black text-sm hover:scale-105 transition-all shadow-xl relative z-10 active:scale-95 disabled:opacity-50`}
              >
                {isReporting ? (
                  <div className="flex items-center gap-2">
                    <Loader2 size={18} className="animate-spin" />
                    Memproses...
                  </div>
                ) : reportSuccess ? (
                  'Sudah Dilapor'
                ) : (
                  'Lapor Sekarang'
                )}
              </button>
              {/* Background Accents */}
              <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-brand-500/20 rounded-full blur-3xl" />
              <div className="absolute -left-20 -top-20 w-60 h-60 bg-white/5 rounded-full blur-2xl" />
            </motion.div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {taxStats.map((stat, i) => (
                <motion.div
                  key={stat.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm relative overflow-hidden group hover:border-brand-100 transition-all cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-8">
                    <div className={`w-14 h-14 bg-slate-50 text-slate-400 rounded-[1.25rem] flex items-center justify-center group-hover:bg-brand-50 group-hover:text-brand-600 transition-all`}>
                      <stat.icon size={28} />
                    </div>
                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${stat.badgeColor}`}>
                      {stat.badge}
                    </span>
                  </div>
                  
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{stat.title}</p>
                    <h4 className="text-3xl font-black text-slate-900 tracking-tight">{stat.amount}</h4>
                  </div>

                  <div className="mt-8 pt-6 border-t border-slate-50 flex items-center justify-between">
                    {stat.details ? (
                      <div className="flex gap-8 w-full">
                        {stat.details.map(d => (
                          <div key={d.label}>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{d.label}</p>
                            <p className="text-sm font-bold text-slate-900">{d.value}</p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 text-slate-500">
                        {stat.title.includes('Gaji') ? <Users size={16} /> : <TrendingDown size={16} />}
                        <span className="text-xs font-medium">{stat.desc}</span>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Tax Calendar */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm"
              >
                <div className="flex items-center justify-between mb-10">
                  <h3 className="text-2xl font-black text-slate-900 tracking-tight">Kalender Pajak</h3>
                  <div className="flex items-center gap-4 bg-slate-50 p-2 rounded-2xl border border-slate-100">
                    <button className="p-1 hover:text-brand-600 transition-colors"><ChevronLeft size={20} /></button>
                    <span className="text-sm font-black text-slate-900 tracking-tighter mx-2">{currentMonth}</span>
                    <button className="p-1 hover:text-brand-600 transition-colors"><ChevronRight size={20} /></button>
                  </div>
                </div>

                <div className="grid grid-cols-7 gap-y-4 text-center mb-8">
                  {['S', 'M', 'R', 'K', 'J', 'S', 'M'].map((day, idx) => (
                    <span key={`${day}-${idx}`} className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{day}</span>
                  ))}
                  {Array.from({ length: 31 }, (_, i) => i + 1).map(day => {
                    const isEvent = calendarItems.find(item => item.day === day);
                    const isToday = day === 14; // Matches current day in metadata for demo
                    const isDeadline = day === 31;

                    return (
                      <div key={day} className="h-12 flex flex-col items-center justify-center relative">
                        <div className={`w-10 h-10 flex items-center justify-center rounded-xl text-sm font-bold transition-all ${
                          isToday ? 'bg-brand-900 text-white shadow-xl shadow-brand-900/40 relative z-10' :
                          isDeadline ? 'bg-brand-100 text-brand-600' :
                          'text-slate-600 hover:bg-slate-50 hover:text-brand-600'
                        }`}>
                          {day}
                        </div>
                        {isEvent && !isToday && (
                          <div className="absolute bottom-1 w-1 h-1 rounded-full bg-brand-500" />
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="space-y-4 mt-10 pt-10 border-t border-slate-50">
                  {calendarItems.map(item => (
                    <div key={item.day} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50/50 border border-slate-100 hover:bg-white hover:shadow-xl hover:shadow-slate-100 transition-all group">
                      <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm ${
                          item.status === 'Selesai' ? 'bg-emerald-100 text-emerald-600' : 'bg-brand-50 text-brand-600'
                        }`}>
                          {item.day}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-900 tracking-tight">{item.label}</p>
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">{currentMonth}</p>
                        </div>
                      </div>
                      <div className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                        item.status === 'Selesai' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-200 text-slate-500'
                      }`}>
                        {item.status}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Simulator */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm flex flex-col"
              >
                <div className="flex items-center justify-between mb-10">
                  <h3 className="text-2xl font-black text-slate-900 tracking-tight">Simulasi Kalkulator</h3>
                  <div className="px-5 py-2.5 bg-slate-50 border border-slate-100 rounded-2xl text-xs font-black text-slate-600 uppercase tracking-widest flex items-center gap-3 cursor-pointer hover:bg-white hover:shadow-lg transition-all">
                    PPh Final 0.5%
                    <ChevronRight size={14} className="rotate-90" />
                  </div>
                </div>

                <div className="flex-1 space-y-8">
                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Total Omzet Bulan Ini</label>
                    <div className="relative group">
                      <div className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 font-bold group-focus-within:text-brand-600 transition-colors">Rp</div>
                      <input 
                        type="text"
                        value={calculatorAmount}
                        onChange={(e) => setCalculatorAmount(e.target.value.replace(/\D/g, ''))}
                        placeholder="0"
                        className="w-full pl-16 pr-6 py-5 bg-slate-50 border border-slate-100 rounded-[1.5rem] text-xl font-black text-slate-900 focus:bg-white focus:ring-8 focus:ring-brand-500/10 focus:border-brand-500 transition-all outline-none"
                      />
                    </div>
                  </div>

                  <div className="bg-emerald-50 p-8 rounded-[2rem] border border-emerald-100 relative overflow-hidden group">
                    <div className="relative z-10 flex items-center justify-between">
                      <div>
                        <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-1">Pajak Terutang ({companyProfile.pphFinalPct}%)</p>
                        <h4 className="text-3xl font-black text-emerald-900 tracking-tight">
                          Rp {(Number(calculatorAmount) * (companyProfile.pphFinalPct / 100)).toLocaleString('id-ID')}
                        </h4>
                      </div>
                      <div className="w-16 h-16 bg-emerald-500 text-white rounded-[1.25rem] flex items-center justify-center shadow-xl shadow-emerald-500/20 group-hover:scale-110 transition-transform">
                        <Calculator size={32} />
                      </div>
                    </div>
                    <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-emerald-500/10 rounded-full blur-2xl" />
                  </div>

                  {billingCode ? (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="p-6 bg-slate-900 text-white rounded-[2rem] flex flex-col items-center gap-4 text-center border-4 border-emerald-500"
                    >
                      <CheckCircle2 className="text-emerald-500" size={32} />
                      <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">ID Billing Anda</p>
                        <h2 className="text-3xl font-black tracking-widest font-mono text-emerald-500 mt-2">{billingCode}</h2>
                      </div>
                      <button 
                        onClick={() => {
                          navigator.clipboard.writeText(billingCode);
                          alert('Disalin ke clipboard!');
                        }}
                        className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-400 hover:text-white transition-all"
                      >
                        <Copy size={14} />
                        Salin Kode
                      </button>
                    </motion.div>
                  ) : (
                    <button 
                      disabled={isGeneratingBilling}
                      onClick={handleGenerateBilling}
                      className="w-full py-5 bg-brand-900 text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:bg-brand-950 shadow-2xl shadow-brand-900/30 transition-all active:scale-[0.98] mt-4 flex items-center justify-center gap-3"
                    >
                      {isGeneratingBilling ? (
                        <>
                          <Loader2 size={18} className="animate-spin" />
                          Generasi Kode...
                        </>
                      ) : (
                        'Buat Kode Billing'
                      )}
                    </button>
                  )}
                </div>

                <div className="mt-10 p-6 bg-slate-50 rounded-2xl border border-dotted border-slate-200 flex items-start gap-4">
                  <div className="w-10 h-10 bg-white rounded-xl shadow-sm border border-slate-100 flex items-center justify-center text-brand-600 shrink-0">
                    <Info size={20} />
                  </div>
                  <p className="text-xs font-medium text-slate-500 leading-relaxed">
                    Berdasarkan PP No. 23 Tahun 2018, tarif PPh Final 0.5% berlaku untuk UMKM dengan peredaran bruto tidak melebihi Rp 4.8 Miliar setahun.
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}

        {activeTab === 'Kalkulator' && (
          <motion.div
            key="kalkulator"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
             {/* Simulator (Full Width version or reused component) */}
             <div className="bg-white p-12 rounded-[3.5rem] border border-slate-100 shadow-xl flex flex-col col-span-full">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
                  <div>
                    <h2 className="text-3xl font-black text-slate-900 tracking-tight">Kalkulator Pajak Masa</h2>
                    <p className="text-slate-500 font-medium mt-2">Simulasikan perhitungan pajak sebelum membuat ID billing</p>
                  </div>
                  <div className="flex gap-2 p-1.5 bg-slate-50 rounded-[1.5rem] border border-slate-100">
                    <button className="px-6 py-3 bg-white shadow-sm rounded-xl text-xs font-black text-brand-600 uppercase tracking-widest">PPh Final</button>
                    <button className="px-6 py-3 text-xs font-black text-slate-400 uppercase tracking-widest hover:text-brand-600 transition-all">PPN</button>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                   <div className="space-y-8">
                      <div className="space-y-4">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Penghasilan Bruto (Omzet)</label>
                        <div className="relative group">
                          <div className="absolute left-6 top-1/2 -translate-y-1/2 text-xl font-bold text-slate-300 group-focus-within:text-brand-600 transition-colors">Rp</div>
                          <input 
                            value={calculatorAmount}
                            onChange={(e) => setCalculatorAmount(e.target.value.replace(/\D/g, ''))}
                            className="w-full pl-20 pr-8 py-6 bg-slate-50 border border-slate-100 rounded-3xl text-2xl font-black text-slate-900 focus:bg-white focus:ring-8 focus:ring-brand-500/10 focus:border-brand-500 transition-all outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-6">
                        <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Tarif Efektif</p>
                          <p className="text-xl font-black text-slate-900">{companyProfile.pphFinalPct}%</p>
                        </div>
                        <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Dasar Pengenaan</p>
                          <p className="text-xl font-black text-slate-900">Bruto</p>
                        </div>
                      </div>
                   </div>

                   <div className="space-y-8">
                      <div className="p-10 bg-brand-900 text-white rounded-[3rem] relative overflow-hidden group shadow-2xl shadow-brand-900/40">
                         <div className="relative z-10 flex flex-col items-center justify-center text-center py-6">
                            <p className="text-[10px] font-black text-brand-300 uppercase tracking-[0.3em] mb-4">Pajak Terutang</p>
                            <h3 className="text-5xl font-black tracking-tighter">
                               Rp {(Number(calculatorAmount) * (companyProfile.pphFinalPct / 100)).toLocaleString('id-ID')}
                            </h3>
                            <div className="h-px w-20 bg-white/20 my-8" />
                            <p className="text-sm font-medium text-brand-100 leading-relaxed max-w-xs">
                               Perhitungan sesuai dengan Peraturan Pemerintah Nomor 23 Tahun 2018.
                            </p>
                         </div>
                         <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/5 rounded-full blur-3xl" />
                      </div>
                      
                      <button 
                        onClick={handleGenerateBilling}
                        className="w-full py-6 bg-emerald-500 text-white rounded-3xl font-black text-sm uppercase tracking-widest hover:bg-emerald-600 shadow-xl shadow-emerald-500/20 transition-all flex items-center justify-center gap-4 group"
                      >
                        {isGeneratingBilling ? <Loader2 size={24} className="animate-spin" /> : <Calculator size={24} className="group-hover:rotate-12 transition-transform" />}
                        {isGeneratingBilling ? 'Proses...' : 'Lanjut ke Pembayaran'}
                      </button>
                   </div>
                </div>
             </div>
          </motion.div>
        )}

        {activeTab === 'Kalender' && (
          <motion.div
            key="kalender"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-white p-12 rounded-[3.5rem] border border-slate-100 shadow-xl"
          >
             {/* Extended Calendar UI */}
             <div className="flex flex-col lg:flex-row gap-12">
                <div className="flex-[1.5]">
                   <div className="flex items-center justify-between mb-12">
                      <h2 className="text-3xl font-black text-slate-900 tracking-tight">Agenda Pajak</h2>
                      <div className="flex items-center gap-4 bg-slate-50 p-2.5 rounded-2xl border border-slate-100">
                        <button className="p-1 hover:text-brand-600 transition-colors"><ChevronLeft size={24} /></button>
                        <span className="text-lg font-black text-slate-900 tracking-tighter mx-4">{currentMonth}</span>
                        <button className="p-1 hover:text-brand-600 transition-colors"><ChevronRight size={24} /></button>
                      </div>
                   </div>

                   <div className="grid grid-cols-7 gap-y-6 text-center">
                    {['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'].map(day => (
                      <span key={day} className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{day}</span>
                    ))}
                    {Array.from({ length: 31 }, (_, i) => i + 1).map(day => {
                      const isEvent = calendarItems.find(item => item.day === day);
                      const isToday = day === 14;
                      return (
                        <div key={day} className="h-20 flex flex-col items-center justify-center relative cursor-pointer group">
                           <div className={`w-14 h-14 flex items-center justify-center rounded-2xl text-lg font-black transition-all ${
                              isToday ? 'bg-brand-900 text-white shadow-2xl shadow-brand-900/40 scale-110 z-10' :
                              isEvent ? 'bg-brand-50 text-brand-600 border border-brand-100' :
                              'text-slate-600 hover:bg-slate-50'
                           }`}>
                              {day}
                           </div>
                           {isEvent && (
                              <div className="absolute top-2 right-4 w-2 h-2 rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/40" />
                           )}
                        </div>
                      );
                    })}
                   </div>
                </div>

                <div className="flex-1 space-y-6 bg-slate-50 p-10 rounded-[2.5rem] border border-slate-100">
                   <h3 className="text-xl font-black text-slate-900 tracking-tight mb-8">Detail Kegiatan</h3>
                   {calendarItems.map(item => (
                      <div key={item.day} className="p-6 bg-white rounded-3xl shadow-sm border border-slate-100 space-y-4">
                         <div className="flex items-center justify-between">
                            <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                               item.status === 'Selesai' ? 'bg-emerald-100 text-emerald-600' : 'bg-brand-50 text-brand-600'
                            }`}>
                               {item.status}
                            </span>
                            <span className="text-sm font-black text-slate-300">#{item.day} Jan</span>
                         </div>
                         <h4 className="text-lg font-black text-slate-900">{item.label}</h4>
                         <p className="text-xs font-medium text-slate-500 leading-relaxed">
                            Lakukan penyetoran pajak tepat waktu untuk menghindari denda administratif sebesar Rp 100.000.
                         </p>
                      </div>
                   ))}
                </div>
             </div>
          </motion.div>
        )}

        {activeTab === 'Riwayat' && (
          <motion.div
            key="riwayat"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-white p-12 rounded-[3.5rem] border border-slate-100 shadow-xl"
          >
             <div className="flex items-center justify-between mb-12">
                <h2 className="text-3xl font-black text-slate-900 tracking-tight">Riwayat Pelaporan</h2>
                <button className="flex items-center gap-2 px-6 py-3 bg-slate-50 rounded-2xl text-xs font-black text-slate-600 uppercase tracking-widest hover:bg-white hover:shadow-lg transition-all border border-slate-100">
                   Unduh Semua
                </button>
             </div>

             <div className="overflow-x-auto">
                <table className="w-full text-left min-w-[700px]">
                   <thead>
                      <tr className="border-b border-slate-100">
                         <th className="pb-6 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Masa Pajak</th>
                         <th className="pb-6 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Jenis Pajak</th>
                         <th className="pb-6 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Nominal</th>
                         <th className="pb-6 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Tgl Lapor</th>
                         <th className="pb-6 text-right text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                      </tr>
                   </thead>
                   <tbody className="divide-y divide-slate-50">
                      {[
                        { masa: 'November 2023', jenis: 'PPh Final UMKM', nominal: 'Rp 1.120.000', tgl: '10 Des 2023', status: 'Selesai' },
                        { masa: 'Oktober 2023', jenis: 'PPh Final UMKM', nominal: 'Rp 980.000', tgl: '11 Nov 2023', status: 'Selesai' },
                        { masa: 'September 2023', jenis: 'PPN Masa', nominal: 'Rp 8.450.000', tgl: '28 Okt 2023', status: 'Selesai' },
                      ].map((log, i) => (
                        <tr key={i} className="group cursor-pointer hover:bg-slate-50/50 transition-all">
                           <td className="py-6 font-bold text-slate-900">{log.masa}</td>
                           <td className="py-6">
                              <span className="px-3 py-1 bg-slate-100 rounded-lg text-[10px] font-black text-slate-500 uppercase tracking-widest">
                                 {log.jenis}
                              </span>
                           </td>
                           <td className="py-6 font-black text-slate-900">{log.nominal}</td>
                           <td className="py-6 text-sm text-slate-500 font-medium">{log.tgl}</td>
                           <td className="py-6 text-right">
                              <div className="flex items-center justify-end gap-2 text-emerald-500 font-black text-xs uppercase tracking-widest">
                                 <CheckCircle2 size={16} />
                                 {log.status}
                              </div>
                           </td>
                        </tr>
                      ))}
                   </tbody>
                </table>
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Tax;

