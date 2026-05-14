import React from 'react';
import { motion } from 'motion/react';
import { Store, User, Hash, FileText } from 'lucide-react';
import { CompanyProfile } from '../../types';

interface Step2Props {
  data: CompanyProfile;
  onChange: (data: Partial<CompanyProfile>) => void;
}

export const Step2CompanyProfile: React.FC<Step2Props> = ({ data, onChange }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-8"
    >
      <div className="text-center mb-8">
        <h2 className="text-2xl font-black text-slate-900 tracking-tight">Profil Perusahaan</h2>
        <p className="text-slate-500">Lengkapi data dasar usaha Anda.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest flex items-center gap-2 mb-4">
            <Store size={16} className="text-brand-500" /> Data Toko
          </h3>
          
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Nama Toko/Usaha *</label>
            <input 
              type="text" 
              value={data.name}
              onChange={(e) => onChange({ name: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 transition-all font-medium text-slate-900 outline-none"
              placeholder="Contoh: Kedai Kopi Senja"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Jenis Usaha *</label>
            <select 
              value={data.type}
              onChange={(e) => onChange({ type: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 transition-all font-medium text-slate-900 outline-none"
            >
              <option value="Retail">Retail</option>
              <option value="Restoran">Restoran</option>
              <option value="Kafe">Kafe</option>
              <option value="Jasa">Jasa</option>
              <option value="Lainnya">Lainnya</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Alamat Lengkap *</label>
            <textarea 
              value={data.address}
              onChange={(e) => onChange({ address: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 transition-all font-medium text-slate-900 outline-none resize-none"
              rows={3}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">No. Telp *</label>
              <input 
                type="text" 
                value={data.phone}
                onChange={(e) => onChange({ phone: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 transition-all font-medium text-slate-900 outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Email</label>
              <input 
                type="email" 
                value={data.email}
                onChange={(e) => onChange({ email: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 transition-all font-medium text-slate-900 outline-none"
              />
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest flex items-center gap-2 mb-4">
            <FileText size={16} className="text-brand-500" /> Legalitas (Opsional)
          </h3>
          
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">NIB</label>
            <input 
              type="text" 
              value={data.nib}
              onChange={(e) => onChange({ nib: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 transition-all font-medium text-slate-900 outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">NPWP</label>
            <input 
              type="text" 
              value={data.npwp}
              onChange={(e) => onChange({ npwp: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 transition-all font-medium text-slate-900 outline-none"
              placeholder="XX.XXX.XXX.X-XXX.XXX"
            />
          </div>

          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest flex items-center gap-2 mb-4 mt-8">
            <User size={16} className="text-brand-500" /> Pemilik (Opsional)
          </h3>
          
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Nama Pemilik</label>
            <input 
              type="text" 
              value={data.ownerName}
              onChange={(e) => onChange({ ownerName: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 transition-all font-medium text-slate-900 outline-none"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};
