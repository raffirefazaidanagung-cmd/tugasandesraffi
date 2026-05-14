import React from 'react';
import { motion } from 'motion/react';
import { Store, ArrowRight, Download } from 'lucide-react';

export const Step1Welcome = ({ onNext }: { onNext: () => void }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex flex-col items-center justify-center text-center py-12"
    >
      <div className="w-24 h-24 bg-brand-50 rounded-3xl flex items-center justify-center text-brand-600 mb-8 mt-4 shadow-sm border border-brand-100">
        <Store size={48} strokeWidth={1.5} />
      </div>
      <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-4">Selamat datang di SiFinance!</h1>
      <p className="text-lg text-slate-600 max-w-lg mb-12">Mari setup toko Anda dalam 5 menit. Dapatkan kontrol penuh atas keuangan dan operasional bisnis Anda.</p>
      
      <button 
        onClick={onNext}
        className="bg-brand-600 hover:bg-brand-700 text-white px-10 py-4 rounded-xl font-bold text-lg flex items-center gap-3 transition-all shadow-xl shadow-brand-600/20 hover:-translate-y-1 w-full max-w-sm justify-center mb-6"
      >
        Mulai Setup
        <ArrowRight size={20} />
      </button>

      <button className="text-brand-600 font-bold hover:underline text-sm flex items-center gap-2">
        <Download size={16} />
        Sudah punya data? Import dari backup
      </button>
    </motion.div>
  );
};
