import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Lock, User, Eye, EyeOff } from 'lucide-react';
import { AccountInfo } from '../../types';

interface Step2Props {
  data: AccountInfo;
  onChange: (data: Partial<AccountInfo>) => void;
}

export const Step2CreateAccount: React.FC<Step2Props> = ({ data, onChange }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-8"
    >
      <div className="text-center mb-8">
        <h2 className="text-2xl font-black text-slate-900 tracking-tight">Buat Akun SiFinance</h2>
        <p className="text-slate-500">Akun ini akan digunakan untuk login ke sistem.</p>
      </div>

      <div className="max-w-md mx-auto space-y-5">
        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Email *</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
              <Mail size={18} />
            </span>
            <input 
              type="email" 
              value={data.email}
              onChange={(e) => onChange({ email: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 py-3 text-sm focus:border-brand-500 outline-none transition-all"
              placeholder="admin@tokosaya.com"
            />
          </div>
        </div>

        <div>
           <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Password *</label>
           <div className="relative">
             <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
               <Lock size={18} />
             </span>
             <input 
               type={showPassword ? 'text' : 'password'}
               value={data.password || ''}
               onChange={(e) => onChange({ password: e.target.value })}
               className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-12 py-3 text-sm focus:border-brand-500 outline-none transition-all"
               placeholder="Minimal 6 karakter"
             />
             <button 
               onClick={() => setShowPassword(!showPassword)}
               className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
             >
               {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
             </button>
           </div>
        </div>

        <div>
           <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Konfirmasi Password *</label>
           <div className="relative">
             <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
               <Lock size={18} />
             </span>
             <input 
               type={showConfirm ? 'text' : 'password'}
               value={data.confirmPassword || ''}
               onChange={(e) => onChange({ confirmPassword: e.target.value })}
               className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-12 py-3 text-sm focus:border-brand-500 outline-none transition-all"
               placeholder="Ulangi password"
             />
             <button 
               onClick={() => setShowConfirm(!showConfirm)}
               className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
             >
               {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
             </button>
           </div>
           {data.password && data.confirmPassword && data.password !== data.confirmPassword && (
             <p className="text-xs text-rose-500 mt-2 font-medium">Password tidak cocok</p>
           )}
        </div>
      </div>
    </motion.div>
  );
};
