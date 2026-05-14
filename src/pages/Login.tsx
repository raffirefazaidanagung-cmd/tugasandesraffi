import React, { useState, useEffect } from 'react';
import { 
  Mail, 
  Lock, 
  ArrowRight, 
  CheckCircle2,
  Building,
  Store,
  ShieldCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const SiFinanceLogo = ({ size = 28, className = "" }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 100 100" 
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path 
      d="M 80 15
         L 40 15 
         C 10 15, 10 50, 40 50 
         L 60 50 
         C 90 50, 90 90, 60 90 
         L 30 90 
         Q 15 90, 15 75"
      stroke="currentColor" 
      strokeWidth="11" 
      strokeLinecap="round" 
      fill="none" 
    />
    <path 
      d="M 43 24 
         L 65 24 
         L 71 39 
         A 6 5 0 0 1 59 39 
         A 6 5 0 0 1 47 39 
         A 6 5 0 0 1 35 39 
         Z" 
      fill="currentColor" 
    />
    <rect x="46" y="58" width="8" height="8" rx="1.5" fill="currentColor" />
    <rect x="56" y="58" width="8" height="8" rx="1.5" fill="currentColor" />
    <rect x="46" y="68" width="8" height="8" rx="1.5" fill="currentColor" />
    <rect x="56" y="68" width="8" height="8" rx="1.5" fill="currentColor" />
  </svg>
);

const TESTIMONIALS = [
  {
    name: "Raffi Agung",
    role: "CEO, TechFlow",
    text: "\"SiFinance mengubah cara saya mengelola arus kas. Fitur laporannya luar biasa presisi, cocok untuk scaling bisnis!\"",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Raffi"
  },
  {
    name: "Arfa Idraki",
    role: "Owner, Kedai Senja",
    text: "\"Sistem Manajemen Inventori dan Kasir Cloud-nya sangat intuitif. Tidak perlu lagi pusing mengatur sinkronisasi stok dan penjualan setiap akhir bulan.\"",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Arfa"
  },
  {
    name: "Ahmad Khalif",
    role: "Founder, KreatifHub",
    text: "\"Sebagai pemilik bisnis, analisa AI dari aplikasi ini sangat membantu memprediksi tren penjualan dan mempersiapkan budget.\"",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmad"
  },
  {
    name: "Vilza Ganteng",
    role: "Direktur, GayaBusana",
    text: "\"Tampilan UI/UX-nya sangat memanjakan mata dan elegan. Mengontrol operasional bisnis dan transaksi harian jadi terasa sangat menyenangkan.\"",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Vilza"
  },
  {
    name: "Ronaldinho",
    role: "Brand Ambassador",
    text: "\"Sistem pembukuan dan kasirnya sangat ajaib, bagaikan gocekan magis di lapangan hijau! Jogo Bonito dalam berbisnis!\"",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ronaldinho"
  }
];

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple simulation for demo
    localStorage.setItem('isAuthenticated', 'true');
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-slate-50 selection:bg-brand-500 selection:text-white">
      {/* Brand Side (Desktop) */}
      <div className="hidden lg:flex lg:w-[45%] bg-gradient-brand relative overflow-hidden p-16 flex-col justify-between">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white/10 rounded-full -mr-64 -mt-64 blur-3xl animate-pulse" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-950/20 rounded-full -ml-32 -mb-32 blur-3xl" />
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-16">
            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-brand-600 shadow-2xl scale-110">
              <SiFinanceLogo size={28} />
            </div>
            <div className="flex flex-col">
              <span className="text-3xl font-black font-display tracking-tight text-white leading-none">SiFinance</span>
              <span className="text-[10px] font-bold text-brand-200 uppercase tracking-[0.3em] mt-1">SME Ecosystem</span>
            </div>
          </div>

          <h1 className="text-6xl font-display font-black text-white leading-[1.1] mb-8 tracking-tight">
            Elevate Your <br />
            <span className="text-brand-200">Business Flow.</span>
          </h1>
          
          <div className="space-y-6 mt-12 mb-24">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <h3 className="text-white font-bold text-xl">Transaksi Kasir Cepat & Praktis</h3>
              <p className="text-brand-100/80 mt-1">Tingkatkan efisiensi pelayanan toko Anda dengan sistem POS modern yang responsif dan mudah digunakan siapa saja.</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
              <h3 className="text-white font-bold text-xl">Manajemen Stok Real-Time</h3>
              <p className="text-brand-100/80 mt-1">Kendalikan ketersediaan barang dan bahan baku secara otomatis tanpa repot, hindari masalah inventori selisih.</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
              <h3 className="text-white font-bold text-xl">Laporan Keuangan Otomatis</h3>
              <p className="text-brand-100/80 mt-1">Dapatkan insight laba rugi instan tiap akhir hari. Pembukuan tercatat rapi tanpa pusing susun laporan manual.</p>
            </motion.div>
          </div>
        </div>

        <div className="relative z-10 w-full min-h-[220px]">
          <div className="absolute inset-0 bg-white/5 backdrop-blur-2xl rounded-[2.5rem] border border-white/10 shadow-2xl p-8 flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
              >
                <p className="text-white font-medium italic mb-4 leading-relaxed text-[15px]">
                  {TESTIMONIALS[activeTestimonial].text}
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl border-2 border-white/20 overflow-hidden bg-white/10 p-0.5">
                    <img src={TESTIMONIALS[activeTestimonial].avatar} alt={TESTIMONIALS[activeTestimonial].name} className="w-full h-full rounded-xl object-cover" />
                  </div>
                  <div>
                    <p className="text-white text-base font-black tracking-tight">{TESTIMONIALS[activeTestimonial].name}</p>
                    <p className="text-brand-300 text-[10px] uppercase tracking-[0.2em] font-black">{TESTIMONIALS[activeTestimonial].role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Login Side */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-24 relative overflow-hidden bg-white">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-50 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-50/50 rounded-full blur-[120px]" />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md bg-white/80 backdrop-blur-sm p-12 rounded-[3.5rem] shadow-2xl shadow-brand-500/5 border border-slate-100 relative z-10"
        >
          <div className="text-center mb-12 lg:hidden">
            <div className="w-16 h-16 bg-gradient-brand rounded-2xl flex items-center justify-center text-white mx-auto shadow-2xl mb-4 scale-110">
              <SiFinanceLogo size={32} />
            </div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tighter">SiFinance</h2>
          </div>

          <div className="mb-12">
            <h2 className="text-4xl font-display font-black text-slate-900 mb-3 tracking-tight">Welcome Back.</h2>
            <p className="text-slate-500 font-medium tracking-tight">Kelola ekosistem bisnis Anda dalam satu genggaman.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-8">
            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-400 ml-1 uppercase tracking-[0.2em]">Business Email</label>
              <div className="relative group">
                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-brand-500 transition-all duration-300" size={20} />
                <input 
                  type="email" 
                  required
                  placeholder="name@business.com"
                  className="w-full pl-14 pr-6 py-5 bg-slate-50/50 border-2 border-transparent rounded-[2rem] focus:bg-white focus:border-brand-500/30 focus:shadow-xl focus:shadow-brand-500/5 transition-all outline-none text-slate-900 font-semibold"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between ml-1">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Secure Password</label>
                <a href="#" className="text-xs font-black text-brand-600 hover:text-brand-700 transition-colors uppercase tracking-wider">Forgot?</a>
              </div>
              <div className="relative group">
                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-brand-500 transition-all duration-300" size={20} />
                <input 
                  type="password" 
                  required
                  placeholder="••••••••"
                  className="w-full pl-14 pr-6 py-5 bg-slate-50/50 border-2 border-transparent rounded-[2rem] focus:bg-white focus:border-brand-500/30 focus: shadow-xl focus:shadow-brand-500/5 transition-all outline-none text-slate-900 font-semibold"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <div className="flex items-center gap-3 px-3">
              <input type="checkbox" id="remember" className="w-5 h-5 rounded-lg border-slate-200 text-brand-600 focus:ring-brand-500/20 transition-all" />
              <label htmlFor="remember" className="text-sm text-slate-500 font-bold tracking-tight cursor-pointer">Remember this workspace</label>
            </div>

            <button 
              type="submit"
              className="w-full py-5 bg-gradient-brand text-white rounded-[2rem] font-bold text-lg flex items-center justify-center gap-3 hover:shadow-2xl hover:shadow-brand-500/40 transform active:scale-[0.98] transition-all duration-500"
            >
              Sign In to Ecosystem
              <ArrowRight size={22} className="group-hover:translate-x-1" />
            </button>
          </form>

          <div className="mt-12 text-center">
            <p className="text-slate-400 text-sm font-medium">
              New to SiFinance? 
              <button 
                onClick={(e) => {
                  e.preventDefault();
                  localStorage.setItem('isAuthenticated', 'true');
                  localStorage.removeItem('sifinance_setup_complete');
                  localStorage.removeItem('sifinance_setup_draft');
                  window.location.href = '/setup';
                }}
                className="font-bold text-brand-600 hover:text-brand-700 ml-2 transition-colors cursor-pointer"
              >
                Buat Akun Baru
              </button>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
