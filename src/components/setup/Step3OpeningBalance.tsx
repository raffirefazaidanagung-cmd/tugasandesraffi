import React from 'react';
import { motion } from 'motion/react';
import { Wallet, Info } from 'lucide-react';
import { OpeningBalance } from '../../types';

interface Step3Props {
  data: OpeningBalance;
  onChange: (data: OpeningBalance) => void;
}

export const Step3OpeningBalance: React.FC<Step3Props> = ({ data, onChange }) => {
  const updateField = (path: string[], value: number) => {
    const newData = { ...data };
    let current: any = newData;
    for (let i = 0; i < path.length - 1; i++) {
        current = current[path[i]];
    }
    current[path[path.length - 1]] = value;
    onChange(newData);
  };

  const totalAssets = 
    data.currentAssets.cashOnHand + 
    data.currentAssets.bankBalances.reduce((a,b) => a + b.amount, 0) + 
    data.currentAssets.accountsReceivable + 
    (data.fixedAssets.equipmentValue || 0) + 
    (data.fixedAssets.vehicleValue || 0) + 
    (data.fixedAssets.propertyValue || 0);

  const totalLiabilities = 
    data.liabilities.supplierDebt + 
    data.liabilities.bankLoan + 
    data.liabilities.otherDebt;

  const totalEquity = data.equity.ownerEquity + data.equity.retainedEarnings;
  
  const balanceDiff = totalAssets - totalLiabilities - totalEquity;

  const isBalanced = balanceDiff === 0;

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="max-h-[60vh] overflow-y-auto pr-2"
    >
      <div className="text-center mb-8">
        <h2 className="text-2xl font-black text-slate-900 tracking-tight">Posisi Keuangan Awal</h2>
        <p className="text-slate-500">Masukkan kondisi keuangan toko Anda saat ini sebagai titik awal pencatatan.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
             <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-4">Aset Lancar</h3>
             <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Kas di Tangan (Tunai)</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">Rp</span>
                    <input type="number" 
                      value={data.currentAssets.cashOnHand || ''} 
                      onChange={e => updateField(['currentAssets', 'cashOnHand'], Number(e.target.value))}
                      className="w-full bg-white border border-slate-200 rounded-xl pl-12 pr-4 py-3 text-sm focus:border-brand-500 font-medium outline-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Saldo Bank</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">Rp</span>
                    <input type="number" 
                      value={data.currentAssets.bankBalances[0]?.amount || ''} 
                      onChange={e => {
                        const newBanks = [...data.currentAssets.bankBalances];
                        if (!newBanks[0]) newBanks[0] = { name: 'Bank UTAMA', amount: 0 };
                        newBanks[0].amount = Number(e.target.value);
                        const newData = { ...data, currentAssets: { ...data.currentAssets, bankBalances: newBanks } };
                        onChange(newData);
                      }}
                      className="w-full bg-white border border-slate-200 rounded-xl pl-12 pr-4 py-3 text-sm focus:border-brand-500 font-medium outline-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Piutang Usaha</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">Rp</span>
                    <input type="number" 
                      value={data.currentAssets.accountsReceivable || ''} 
                      onChange={e => updateField(['currentAssets', 'accountsReceivable'], Number(e.target.value))}
                      className="w-full bg-white border border-slate-200 rounded-xl pl-12 pr-4 py-3 text-sm focus:border-brand-500 font-medium outline-none" />
                  </div>
                </div>
             </div>
          </div>

          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
             <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-4">Kewajiban (Hutang)</h3>
             <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Hutang Supplier</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">Rp</span>
                    <input type="number" 
                      value={data.liabilities.supplierDebt || ''} 
                      onChange={e => updateField(['liabilities', 'supplierDebt'], Number(e.target.value))}
                      className="w-full bg-white border border-slate-200 rounded-xl pl-12 pr-4 py-3 text-sm focus:border-brand-500 font-medium outline-none" />
                  </div>
                </div>
             </div>
          </div>
          
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
             <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest">Modal</h3>
                <button 
                  onClick={() => updateField(['equity', 'ownerEquity'], totalAssets - totalLiabilities)}
                  className="text-[10px] bg-brand-100 text-brand-700 px-2 py-1 rounded-md font-bold uppercase tracking-widest hover:bg-brand-200">
                  Auto-Kalkulasi
                </button>
             </div>
             <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Modal Awal</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">Rp</span>
                    <input type="number" 
                      value={data.equity.ownerEquity || ''} 
                      onChange={e => updateField(['equity', 'ownerEquity'], Number(e.target.value))}
                      className="w-full bg-white border border-slate-200 rounded-xl pl-12 pr-4 py-3 text-sm focus:border-brand-500 font-medium outline-none" />
                  </div>
                </div>
             </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white border text-center p-6 rounded-2xl shadow-sm sticky top-0">
             <div className="w-12 h-12 bg-indigo-50 text-indigo-500 rounded-full flex items-center justify-center mx-auto mb-4">
               <Wallet size={24} />
             </div>
             <h3 className="font-bold text-slate-900 text-sm uppercase tracking-widest mb-4">Ringkasan Neraca</h3>
             
             <div className="space-y-3 mb-6">
               <div className="flex justify-between text-sm">
                 <span className="text-slate-500">ASET</span>
                 <span className="font-bold text-slate-900">Rp {totalAssets.toLocaleString('id-ID')}</span>
               </div>
               <div className="flex justify-between text-sm">
                 <span className="text-slate-500">KEWAJIBAN</span>
                 <span className="font-bold text-slate-900">- Rp {totalLiabilities.toLocaleString('id-ID')}</span>
               </div>
               <div className="h-px bg-slate-100 my-2"></div>
               <div className="flex justify-between text-sm">
                 <span className="text-slate-500 font-bold">ASET BERSIH</span>
                 <span className="font-bold text-slate-900">Rp {(totalAssets - totalLiabilities).toLocaleString('id-ID')}</span>
               </div>
               <div className="flex justify-between text-sm">
                 <span className="text-slate-500">MODAL</span>
                 <span className="font-bold text-slate-900">Rp {totalEquity.toLocaleString('id-ID')}</span>
               </div>
             </div>

             {!isBalanced && (
               <div className="bg-amber-50 text-amber-700 p-3 rounded-xl text-xs font-medium flex items-start gap-2 text-left">
                  <Info size={16} className="shrink-0 mt-0.5" />
                  <p>Selisih <b>Rp {Math.abs(balanceDiff).toLocaleString('id-ID')}</b>. Neraca harus seimbang (Aset = Kewajiban + Modal). Gunakan tombol auto-kalkulasi pada bagian modal.</p>
               </div>
             )}
             {isBalanced && totalAssets > 0 && (
               <div className="bg-emerald-50 text-emerald-700 p-3 rounded-xl text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2">
                 Neraca Seimbang ✓
               </div>
             )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
