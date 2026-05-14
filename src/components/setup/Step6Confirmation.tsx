import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Rocket, Store, Wallet, Package, Receipt } from 'lucide-react';
import { CompanyProfile, OpeningBalance, InventoryItem, TaxSettings, StoreSettings } from '../../types';

interface Step6Props {
  companyProfile: CompanyProfile;
  openingBalance: OpeningBalance;
  inventory: InventoryItem[];
  taxSettings: TaxSettings;
  storeSettings: StoreSettings;
  onEditStep: (step: number) => void;
  onFinish: () => void;
}

export const Step6Confirmation: React.FC<Step6Props> = ({ 
  companyProfile, 
  openingBalance, 
  inventory, 
  taxSettings, 
  storeSettings,
  onEditStep,
  onFinish
}) => {
  const totalAssets = 
    openingBalance.currentAssets.cashOnHand + 
    openingBalance.currentAssets.bankBalances.reduce((a,b) => a + b.amount, 0) + 
    openingBalance.currentAssets.accountsReceivable + 
    (openingBalance.fixedAssets.equipmentValue || 0) + 
    (openingBalance.fixedAssets.vehicleValue || 0) + 
    (openingBalance.fixedAssets.propertyValue || 0);

  const totalItemValue = inventory.reduce((acc, item) => acc + ((item.stock || 0) * (item.price || 0)), 0);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="space-y-8 max-h-[60vh] overflow-y-auto pr-2 pb-4"
    >
      <div className="text-center mb-10">
        <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-500 mx-auto mb-6 shadow-sm border border-emerald-100">
          <CheckCircle2 size={40} />
        </div>
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">Semua Siap!</h2>
        <p className="text-slate-500 mt-2 text-lg max-w-lg mx-auto">Periksa kembali ringkasan data toko Anda sebelum mulai menggunakan SiFinance.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Profile Card */}
        <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl relative group">
          <div className="flex items-center gap-3 mb-4">
             <Store className="text-brand-500" size={20} />
             <h3 className="font-bold text-slate-900">Profil Toko</h3>
          </div>
          <div className="space-y-2 text-sm text-slate-600">
             <p><span className="text-slate-400 w-24 inline-block">Nama Toko:</span> <span className="font-bold text-slate-900">{companyProfile.name}</span> ({companyProfile.type})</p>
             <p><span className="text-slate-400 w-24 inline-block">Lokasi:</span> <span className="font-medium">{companyProfile.address}</span></p>
             <p><span className="text-slate-400 w-24 inline-block">Pemilik:</span> <span className="font-medium">{companyProfile.ownerName || '-'}</span></p>
          </div>
          <button onClick={() => onEditStep(3)} className="absolute top-4 right-4 text-xs font-bold text-brand-600 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">Edit</button>
        </div>

        {/* Finance Card */}
        <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl relative group">
          <div className="flex items-center gap-3 mb-4">
             <Wallet className="text-brand-500" size={20} />
             <h3 className="font-bold text-slate-900">Posisi Keuangan</h3>
          </div>
          <div className="space-y-2 text-sm text-slate-600">
             <p><span className="text-slate-400 w-24 inline-block">Total Aset:</span> <span className="font-bold text-slate-900">Rp {totalAssets.toLocaleString('id-ID')}</span></p>
             <p><span className="text-slate-400 w-24 inline-block">Kewajiban:</span> <span className="font-medium text-rose-600">Rp {(openingBalance.liabilities.supplierDebt + openingBalance.liabilities.bankLoan + openingBalance.liabilities.otherDebt).toLocaleString('id-ID')}</span></p>
             <p><span className="text-slate-400 w-24 inline-block">Modal:</span> <span className="font-bold text-emerald-600">Rp {(openingBalance.equity.ownerEquity + openingBalance.equity.retainedEarnings).toLocaleString('id-ID')}</span></p>
          </div>
          <button onClick={() => onEditStep(4)} className="absolute top-4 right-4 text-xs font-bold text-brand-600 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">Edit</button>
        </div>

        {/* Inventory Card */}
        <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl relative group">
          <div className="flex items-center gap-3 mb-4">
             <Package className="text-brand-500" size={20} />
             <h3 className="font-bold text-slate-900">Inventori</h3>
          </div>
          <div className="space-y-2 text-sm text-slate-600">
             <p><span className="text-slate-400 w-24 inline-block">Total Item:</span> <span className="font-bold text-slate-900">{inventory.length} item</span></p>
             <p><span className="text-slate-400 w-24 inline-block">Nilai Stok:</span> <span className="font-medium text-emerald-600">Rp {totalItemValue.toLocaleString('id-ID')}</span></p>
          </div>
          <button onClick={() => onEditStep(5)} className="absolute top-4 right-4 text-xs font-bold text-brand-600 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">Edit</button>
        </div>

        {/* Tax Card */}
        <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl relative group">
          <div className="flex items-center gap-3 mb-4">
             <Receipt className="text-brand-500" size={20} />
             <h3 className="font-bold text-slate-900">Pajak & Operasional</h3>
          </div>
          <div className="space-y-2 text-sm text-slate-600">
             <p><span className="text-slate-400 w-24 inline-block">Status PKP:</span> <span className="font-bold text-slate-900">{taxSettings.isPKP ? `Ya (${taxSettings.ppnRate}%)` : 'Tidak'}</span></p>
             <p><span className="text-slate-400 w-24 inline-block">Pajak Menu:</span> <span className="font-medium">{storeSettings.isTaxInclusive ? 'Inclusive (Sudah termasuk)' : 'Exclusive (Belum termasuk)'}</span></p>
             <p><span className="text-slate-400 w-24 inline-block">Pembayaran:</span> <span className="font-medium truncate">{storeSettings.paymentMethods.join(', ')}</span></p>
          </div>
          <button onClick={() => onEditStep(6)} className="absolute top-4 right-4 text-xs font-bold text-brand-600 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">Edit</button>
        </div>
      </div>

      <div className="flex justify-center mt-12 pt-8 border-t border-slate-100">
        <button 
          onClick={onFinish}
          className="bg-brand-600 hover:bg-brand-700 text-white px-10 py-4 rounded-xl font-bold flex items-center gap-3 transition-all shadow-xl shadow-brand-600/20 hover:-translate-y-1 w-full max-w-sm justify-center text-lg"
        >
          <Rocket size={20} />
          Mulai Gunakan SiFinance
        </button>
      </div>

    </motion.div>
  );
};
