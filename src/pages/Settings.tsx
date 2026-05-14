import React from 'react';
import { 
  Settings as SettingsIcon, 
  Store, 
  CreditCard, 
  Bell, 
  Shield, 
  User,
  Globe,
  Languages,
  ChevronRight,
  LogOut,
  AppWindow
} from 'lucide-react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const SettingItem = ({ icon: Icon, title, description, color, onClick }: any) => (
  <div 
    onClick={onClick}
    className="flex items-center justify-between p-4 rounded-2xl border border-slate-100 hover:border-brand-200 hover:bg-brand-50/30 transition-all cursor-pointer group"
  >
    <div className="flex items-center gap-4">
      <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center`}>
        <Icon size={22} />
      </div>
      <div>
        <h4 className="font-bold text-slate-900">{title}</h4>
        <p className="text-sm text-slate-500">{description}</p>
      </div>
    </div>
    <ChevronRight size={20} className="text-slate-300 group-hover:text-brand-500 group-hover:translate-x-1 transition-all" />
  </div>
);

const Settings = () => {
  const { language, setLanguage, t } = useLanguage();
  const navigate = useNavigate();

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-10">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">{t('settings')}</h1>
        <p className="text-slate-500 mt-1">Konfigurasi toko dan preferensi akun Anda.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Store size={20} className="text-brand-600" />
            Operasional Toko
          </h3>
          <div className="space-y-3">
            <SettingItem 
              icon={Store} 
              title="Informasi Toko" 
              description="Nama Toko, Alamat, dan Kontak" 
              color="bg-brand-50 text-brand-600"
              onClick={() => navigate('/settings/profile')}
            />
            <SettingItem 
              icon={AppWindow} 
              title="Data Awal Perusahaan" 
              description="Review atau Setup Ulang Toko" 
              color="bg-indigo-50 text-indigo-600"
              onClick={() => navigate('/setup')}
            />
            <SettingItem 
              icon={CreditCard} 
              title="Metode Pembayaran" 
              description="QRIS, Bank, dan E-Wallet" 
              color="bg-emerald-50 text-emerald-600"
            />
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <User size={20} className="text-brand-600" />
            Akun & Keamanan
          </h3>
          <div className="space-y-3">
            <SettingItem 
              icon={User} 
              title="Profil Pengguna" 
              description="Email, Password, dan Foto" 
              color="bg-amber-50 text-amber-600"
            />
            <SettingItem 
              icon={Shield} 
              title="Hak Akses" 
              description="Manajemen Role & PIN" 
              color="bg-rose-50 text-rose-600"
            />
            <SettingItem 
              icon={Bell} 
              title="Notifikasi" 
              description="Stok & Laporan Harian" 
              color="bg-violet-50 text-violet-600"
            />
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Globe size={20} className="text-brand-600" />
            Lainnya
          </h3>
          <div className="space-y-3">
            <SettingItem 
              icon={Languages} 
              title={t('language')} 
              description={language === 'id' ? 'Indonesia (Indonesian)' : 'English'} 
              onClick={() => setLanguage(language === 'id' ? 'en' : 'id')}
              color="bg-slate-100 text-slate-600"
            />
            <div 
              onClick={() => {
                localStorage.removeItem('isAuthenticated');
                window.location.href = '/login';
              }}
              className="flex items-center justify-between p-4 rounded-2xl border border-rose-100 hover:bg-rose-50 transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-rose-50 text-rose-600 rounded-xl flex items-center justify-center">
                  <LogOut size={22} />
                </div>
                <div>
                  <h4 className="font-bold text-rose-600">{t('logout')}</h4>
                  <p className="text-sm text-rose-400">Logout dari dashboard ini</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Settings;
