import React from 'react';
import { motion } from 'motion/react';
import { Receipt, CreditCard } from 'lucide-react';
import { TaxSettings, StoreSettings } from '../../types';

interface Step5Props {
  taxData: TaxSettings;
  storeData: StoreSettings;
  onTaxChange: (data: Partial<TaxSettings>) => void;
  onStoreChange: (data: Partial<StoreSettings>) => void;
}

export const Step5TaxSettings: React.FC<Step5Props> = ({ taxData, storeData, onTaxChange, onStoreChange }) => {
  const togglePaymentMethod = (method: string) => {
    const methods = [...storeData.paymentMethods];
    if (methods.includes(method)) {
      onStoreChange({ paymentMethods: methods.filter(m => m !== method) });
    } else {
      methods.push(method);
      onStoreChange({ paymentMethods: methods });
    }
  };

  const paymentOptions = ['Tunai', 'QRIS', 'Transfer Bank', 'Kartu Debit', 'Kredit'];

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-8 max-h-[60vh] overflow-y-auto pr-2"
    >
      <div className="text-center mb-8">
        <h2 className="text-2xl font-black text-slate-900 tracking-tight">Pengaturan Pajak & Keuangan</h2>
        <p className="text-slate-500">Sesuaikan aturan pajak dan metode operasional toko Anda.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest flex items-center gap-2 mb-4 bg-slate-100 p-3 rounded-xl border border-slate-200">
            <Receipt size={16} className="text-brand-500" /> Pengaturan Pajak
          </h3>
          
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-4">
             <div className="flex items-center justify-between">
                <div>
                   <label className="block text-sm font-bold text-slate-900">Perusahaan PKP?</label>
                   <p className="text-xs text-slate-500 mt-1">Pengusaha Kena Pajak (wajib pungut PPN)</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" checked={taxData.isPKP} onChange={e => onTaxChange({ isPKP: e.target.checked })} />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-500"></div>
                </label>
             </div>

             {taxData.isPKP && (
               <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Tarif PPN (%)</label>
                  <input 
                    type="number" 
                    value={taxData.ppnRate || ''}
                    onChange={(e) => onTaxChange({ ppnRate: Number(e.target.value) })}
                    className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-brand-500 outline-none"
                    placeholder="11"
                  />
               </div>
             )}

             <div className="pt-4 border-t border-slate-200">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Tarif PPh Final UMKM (%)</label>
                <input 
                  type="number" 
                  step="0.1"
                  value={taxData.pphFinalRate || ''}
                  onChange={(e) => onTaxChange({ pphFinalRate: Number(e.target.value) })}
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-brand-500 outline-none"
                  placeholder="0.5"
                />
             </div>

             <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Omzet Berjalan (Pra-SiFinance)</label>
                <p className="text-[10px] text-slate-500 mb-2 leading-relaxed">Jika mulai pertengahan tahun, masukkan total omzet bulan-bulan sebelumnya untuk kalkulasi pajak yang tepat.</p>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">Rp</span>
                  <input 
                    type="number" 
                    value={taxData.previousOmzet || ''}
                    onChange={(e) => onTaxChange({ previousOmzet: Number(e.target.value) })}
                    className="w-full bg-white border border-slate-200 rounded-xl pl-12 pr-4 py-3 text-sm focus:border-brand-500 outline-none"
                    placeholder="0"
                  />
                </div>
             </div>
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest flex items-center gap-2 mb-4 bg-slate-100 p-3 rounded-xl border border-slate-200">
            <CreditCard size={16} className="text-brand-500" /> Operasional & Keuangan
          </h3>
          
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-6">
             <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Metode Pembayaran</label>
                <div className="flex flex-wrap gap-2">
                   {paymentOptions.map(opt => (
                     <button
                       key={opt}
                       onClick={() => togglePaymentMethod(opt)}
                       className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${storeData.paymentMethods.includes(opt) ? 'bg-brand-500 text-white shadow-md' : 'bg-white border border-slate-200 text-slate-500 hover:border-brand-200'}`}
                     >
                       {opt}
                     </button>
                   ))}
                </div>
             </div>

             <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                <div>
                   <label className="block text-sm font-bold text-slate-900">Harga Termasuk Pajak?</label>
                   <p className="text-xs text-slate-500 mt-1">Harga menu sudah include pajak (Tax Inclusive)</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" checked={storeData.isTaxInclusive} onChange={e => onStoreChange({ isTaxInclusive: e.target.checked })} />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-500"></div>
                </label>
             </div>

             <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-200">
               <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Siklus Laporan</label>
                  <select
                    value={storeData.reportPeriod}
                    onChange={e => onStoreChange({ reportPeriod: e.target.value as any })}
                    className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-brand-500 outline-none"
                  >
                     <option value="Bulanan">Bulanan</option>
                     <option value="Mingguan">Mingguan</option>
                  </select>
               </div>
               <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Hari Awal</label>
                  <select
                    value={storeData.startDay}
                    onChange={e => onStoreChange({ startDay: e.target.value as any })}
                    className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:border-brand-500 outline-none"
                  >
                     <option value="Senin">Senin</option>
                     <option value="Minggu">Minggu</option>
                  </select>
               </div>
             </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
