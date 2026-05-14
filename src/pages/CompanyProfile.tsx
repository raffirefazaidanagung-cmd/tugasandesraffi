import React, { useState, useEffect } from 'react';
import { 
  Store, 
  User, 
  CreditCard, 
  Clock, 
  Image as ImageIcon, 
  Save, 
  RotateCcw,
  Building2,
  Mail,
  Phone,
  MapPin,
  Globe,
  FileText,
  AlertCircle,
  CheckCircle2,
  ChevronLeft
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useStore } from '../context/StoreContext';
import { useNavigate } from 'react-router-dom';
import { CompanyProfile as ICompanyProfile } from '../types';

const CompanyProfile = () => {
  const { companyProfile, updateCompanyProfile } = useStore();
  const navigate = useNavigate();
  const [profile, setProfile] = useState<ICompanyProfile>(companyProfile);
  const [activeTab, setActiveTab ] = useState<'identitas' | 'pemilik' | 'keuangan' | 'informasi'>('identitas');
  const [showToast, setShowToast] = useState(false);

  const handleSave = () => {
    updateCompanyProfile(profile);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleReset = () => {
    if (window.confirm('Apakah Anda yakin ingin mereset perubahan?')) {
      setProfile(companyProfile);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
  };

  const handleOperationalChange = (day: string, field: string, value: string | boolean) => {
    setProfile(prev => ({
      ...prev,
      operationalHours: {
        ...prev.operationalHours,
        [day]: {
          ...prev.operationalHours[day],
          [field]: value
        }
      }
    }));
  };

  // Sync state if context changes externally
  useEffect(() => {
    setProfile(companyProfile);
  }, [companyProfile]);

  const tabs = [
    { id: 'identitas', label: 'Identitas Usaha', icon: Building2 },
    { id: 'pemilik', label: 'Profil Pemilik', icon: User },
    { id: 'keuangan', label: 'Keuangan', icon: CreditCard },
    { id: 'informasi', label: 'Informasi Struk', icon: FileText },
  ];

  return (
    <div className="max-w-[1400px] mx-auto space-y-8 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/settings')}
            className="w-12 h-12 bg-white border border-slate-100 rounded-xl flex items-center justify-center text-slate-400 hover:text-brand-600 hover:border-brand-100 transition-all shadow-sm"
          >
            <ChevronLeft size={24} />
          </button>
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">Pengaturan Profil</h1>
            <p className="text-slate-500 font-medium">Kelola identitas bisnis dan konfigurasi sistem SiFinance.</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={handleReset}
            className="flex items-center gap-2 px-6 py-3 border-2 border-slate-100 text-slate-400 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-slate-50 hover:text-slate-600 transition-all active:scale-95"
          >
            <RotateCcw size={16} />
            Reset
          </button>
          <button 
            onClick={handleSave}
            className="flex items-center gap-2 px-8 py-3 bg-brand-900 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-brand-950 transition-all shadow-xl shadow-brand-900/20 active:scale-95"
          >
            <Save size={16} />
            Simpan Perubahan
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Form Sections */}
        <div className="lg:col-span-8 space-y-8">
          {/* Navigation Tabs */}
          <div className="bg-white p-2 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex-1 flex items-center justify-center gap-3 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
                  activeTab === tab.id 
                    ? 'bg-brand-50 text-brand-600 shadow-sm' 
                    : 'text-slate-400 hover:bg-slate-50 hover:text-slate-600'
                }`}
              >
                <tab.icon size={18} />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Form Content */}
          <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden">
            <div className="p-10">
              <AnimatePresence mode="wait">
                {activeTab === 'identitas' && (
                  <motion.div 
                    key="identitas"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-8"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Nama Usaha</label>
                        <input 
                          type="text" 
                          name="name"
                          value={profile.name}
                          onChange={handleChange}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold focus:bg-white focus:border-brand-500 outline-none transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Jenis Usaha</label>
                        <select 
                          name="type"
                          value={profile.type}
                          onChange={handleChange}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold focus:bg-white focus:border-brand-500 outline-none transition-all"
                        >
                          <option>Kafe</option>
                          <option>Restoran</option>
                          <option>Retail</option>
                          <option>Jasa</option>
                          <option>Lainnya</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">NIB (13 Digit)</label>
                        <input 
                          type="text" 
                          name="nib"
                          maxLength={13}
                          value={profile.nib}
                          onChange={handleChange}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold focus:bg-white focus:border-brand-500 outline-none transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">NPWP Perusahaan</label>
                        <input 
                          type="text" 
                          name="npwp"
                          placeholder="XX.XXX.XXX.X-XXX.XXX"
                          value={profile.npwp}
                          onChange={handleChange}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold focus:bg-white focus:border-brand-500 outline-none transition-all"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Alamat Lengkap</label>
                      <textarea 
                        name="address"
                        rows={3}
                        value={profile.address}
                        onChange={handleChange}
                        className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold focus:bg-white focus:border-brand-500 outline-none transition-all resize-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Kota</label>
                        <input 
                          type="text" 
                          name="city"
                          value={profile.city}
                          onChange={handleChange}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold focus:bg-white focus:border-brand-500 outline-none transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Provinsi</label>
                        <input 
                          type="text" 
                          name="province"
                          value={profile.province}
                          onChange={handleChange}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold focus:bg-white focus:border-brand-500 outline-none transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Kode Pos</label>
                        <input 
                          type="text" 
                          name="postalCode"
                          value={profile.postalCode}
                          onChange={handleChange}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold focus:bg-white focus:border-brand-500 outline-none transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Nomor Telepon</label>
                        <input 
                          type="text" 
                          name="phone"
                          value={profile.phone}
                          onChange={handleChange}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold focus:bg-white focus:border-brand-500 outline-none transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Bisnis</label>
                        <input 
                          type="email" 
                          name="email"
                          value={profile.email}
                          onChange={handleChange}
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold focus:bg-white focus:border-brand-500 outline-none transition-all"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'pemilik' && (
                  <motion.div 
                    key="pemilik"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-8"
                  >
                    <div className="flex flex-col md:flex-row gap-10 items-start">
                      <div className="relative group">
                        {profile.ownerPhoto ? (
                           <img 
                             src={profile.ownerPhoto} 
                             alt="Owner" 
                             className="w-40 h-40 rounded-[2.5rem] object-cover ring-4 ring-brand-50 shadow-lg"
                           />
                        ) : (
                           <div className="w-40 h-40 rounded-[2.5rem] bg-brand-50 border-4 border-white shadow-lg flex items-center justify-center">
                             <User size={48} className="text-brand-300" />
                           </div>
                        )}
                        <button className="absolute -bottom-2 -right-2 p-3 bg-brand-600 text-white rounded-2xl shadow-xl shadow-brand-500/30 hover:bg-brand-700 transition-all active:scale-90">
                          <ImageIcon size={20} />
                        </button>
                      </div>
                      <div className="flex-1 w-full space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Nama Pemilik</label>
                            <input 
                              type="text" 
                              name="ownerName"
                              value={profile.ownerName}
                              onChange={handleChange}
                              className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold focus:bg-white focus:border-brand-500 outline-none transition-all"
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Jabatan</label>
                            <input 
                              type="text" 
                              name="ownerRole"
                              value={profile.ownerRole}
                              onChange={handleChange}
                              className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold focus:bg-white focus:border-brand-500 outline-none transition-all"
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Nomor HP</label>
                            <input 
                              type="text" 
                              name="ownerPhone"
                              value={profile.ownerPhone}
                              onChange={handleChange}
                              className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold focus:bg-white focus:border-brand-500 outline-none transition-all"
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Pribadi</label>
                            <input 
                              type="email" 
                              name="ownerEmail"
                              value={profile.ownerEmail}
                              onChange={handleChange}
                              className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold focus:bg-white focus:border-brand-500 outline-none transition-all"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'keuangan' && (
                  <motion.div 
                    key="keuangan"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-8"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                       <div className="p-8 rounded-[2rem] bg-indigo-50/50 border border-indigo-100 space-y-6">
                          <h4 className="flex items-center gap-2 text-sm font-black text-indigo-700 uppercase tracking-widest">
                             <CreditCard size={18} />
                             Mata Uang & Format
                          </h4>
                          <div className="space-y-4">
                            <div className="space-y-2">
                              <label className="text-[10px] font-black text-indigo-400 uppercase tracking-widest ml-1">Mata Uang</label>
                              <select 
                                name="currency"
                                value={profile.currency}
                                onChange={handleChange}
                                className="w-full px-5 py-4 bg-white border border-indigo-100 rounded-2xl text-sm font-bold outline-none"
                              >
                                <option value="IDR">Rupiah (IDR)</option>
                                <option value="USD">US Dollar (USD)</option>
                                <option value="SGD">Singapore Dollar (SGD)</option>
                              </select>
                            </div>
                            <div className="space-y-2">
                              <label className="text-[10px] font-black text-indigo-400 uppercase tracking-widest ml-1">Format Angka</label>
                              <select 
                                name="numberFormat"
                                value={profile.numberFormat}
                                onChange={handleChange}
                                className="w-full px-5 py-4 bg-white border border-indigo-100 rounded-2xl text-sm font-bold outline-none"
                              >
                                <option value="id-ID">Rp 1.000.000 (id-ID)</option>
                                <option value="en-US">$ 1,000,000 (en-US)</option>
                              </select>
                            </div>
                          </div>
                       </div>

                       <div className="p-8 rounded-[2rem] bg-emerald-50/50 border border-emerald-100 space-y-6">
                          <h4 className="flex items-center gap-2 text-sm font-black text-emerald-700 uppercase tracking-widest">
                             <FileText size={18} />
                             Kebijakan Pajak
                          </h4>
                          <div className="space-y-4">
                            <div className="space-y-2">
                              <label className="text-[10px] font-black text-emerald-400 uppercase tracking-widest ml-1">PPN Default (%)</label>
                              <div className="relative">
                                <input 
                                  type="number" 
                                  name="defaultTaxPct"
                                  value={profile.defaultTaxPct}
                                  onChange={handleChange}
                                  className="w-full px-5 py-4 bg-white border border-emerald-100 rounded-2xl text-sm font-bold outline-none"
                                />
                                <span className="absolute right-6 top-1/2 -translate-y-1/2 font-black text-emerald-500">%</span>
                              </div>
                            </div>
                            <div className="space-y-2">
                              <label className="text-[10px] font-black text-emerald-400 uppercase tracking-widest ml-1">PPh Final UMKM (%)</label>
                              <div className="relative">
                                <input 
                                  type="number" 
                                  name="pphFinalPct"
                                  value={profile.pphFinalPct}
                                  onChange={handleChange}
                                  className="w-full px-5 py-4 bg-white border border-emerald-100 rounded-2xl text-sm font-bold outline-none"
                                />
                                <span className="absolute right-6 top-1/2 -translate-y-1/2 font-black text-emerald-500">%</span>
                              </div>
                            </div>
                          </div>
                       </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'informasi' && (
                  <motion.div 
                    key="informasi"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-8"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                       <div className="md:col-span-1 space-y-6">
                          <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Logo Toko</label>
                            <div className="border-4 border-dashed border-slate-100 rounded-3xl p-6 flex flex-col items-center justify-center gap-4 bg-slate-50 hover:bg-slate-100/50 hover:border-brand-200 transition-all cursor-pointer group">
                               {profile.logo ? (
                                  <img src={profile.logo} className="w-24 h-24 object-contain group-hover:scale-110 transition-transform" />
                               ) : (
                                  <Store size={48} className="text-slate-300 group-hover:scale-110 transition-transform" />
                               )}
                               <div className="text-center">
                                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Klik untuk ganti</p>
                                  <p className="text-[9px] text-slate-300 mt-1">PNG/JPG up to 2MB</p>
                               </div>
                            </div>
                          </div>
                       </div>
                       <div className="md:col-span-2 space-y-6">
                         <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Footer Struk Belanja</label>
                            <textarea 
                              name="receiptFooter"
                              rows={3}
                              value={profile.receiptFooter}
                              onChange={handleChange}
                              className="w-full px-6 py-5 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold focus:bg-white focus:border-brand-500 outline-none transition-all resize-none"
                              placeholder="Misal: Barang yang sudah dibeli tidak dapat ditukar."
                            />
                         </div>

                         <div className="space-y-4">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                               <Clock size={14} />
                               Jam Operasional
                            </label>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                               {Object.entries(profile.operationalHours).map(([day, hours]) => (
                                 <div key={day} className="flex items-center justify-between p-4 bg-slate-50 border border-slate-100 rounded-2xl">
                                    <span className="text-xs font-black text-slate-700 w-20">{day}</span>
                                    <div className="flex items-center gap-2">
                                       <input 
                                          type="time" 
                                          value={hours.open}
                                          disabled={hours.isClosed}
                                          onChange={(e) => handleOperationalChange(day, 'open', e.target.value)}
                                          className="bg-white px-2 py-1 border border-slate-200 rounded-lg text-xs font-bold disabled:opacity-50"
                                       />
                                       <span className="text-slate-300">-</span>
                                       <input 
                                          type="time" 
                                          value={hours.close}
                                          disabled={hours.isClosed}
                                          onChange={(e) => handleOperationalChange(day, 'close', e.target.value)}
                                          className="bg-white px-2 py-1 border border-slate-200 rounded-lg text-xs font-bold disabled:opacity-50"
                                       />
                                       <input 
                                          type="checkbox"
                                          checked={hours.isClosed}
                                          onChange={(e) => handleOperationalChange(day, 'isClosed', e.target.checked)}
                                          className="hidden"
                                          id={`closed-${day}`}
                                       />
                                       <label 
                                          htmlFor={`closed-${day}`}
                                          className={`ml-2 px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-tight cursor-pointer transition-all ${
                                            hours.isClosed ? 'bg-rose-500 text-white' : 'bg-slate-200 text-slate-500 hover:bg-slate-300'
                                          }`}
                                       >
                                          {hours.isClosed ? 'Tutup' : 'Buka'}
                                       </label>
                                    </div>
                                 </div>
                               ))}
                            </div>
                         </div>
                       </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="p-8 bg-slate-50/50 border-t border-slate-100 flex items-center gap-4">
               <AlertCircle size={20} className="text-brand-500" />
               <p className="text-xs text-slate-500 font-medium">
                  Pastikan semua data sudah benar sebelum menyimpan. Data ini akan ditampilkan pada seluruh ekosistem administrasi toko.
               </p>
            </div>
          </div>
        </div>

        {/* Right Column: Live Preview Card */}
        <div className="lg:col-span-4 sticky top-10 space-y-8">
           <h3 className="text-sm font-black text-slate-900 uppercase tracking-[0.2em] px-4 flex items-center justify-between">
              Preview Real-time
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
           </h3>

           {/* ID Card Style Preview */}
           <div className="relative group perspective-1000">
              <div className="bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900 aspect-[1.586/1] rounded-[2.5rem] shadow-2xl shadow-brand-500/30 p-8 text-white relative overflow-hidden flex flex-col justify-between">
                 <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                 <div className="absolute bottom-0 left-0 w-48 h-48 bg-brand-400/10 rounded-full blur-2xl translate-y-1/3 -translate-x-1/4"></div>
                 
                 <div className="relative flex justify-between items-start">
                    <div className="flex items-center gap-4">
                       <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center p-2 shadow-inner text-brand-600 font-bold text-xl">
                          {profile.logo ? (
                            <img src={profile.logo} alt="Logo" className="w-full h-full object-contain" />
                          ) : (
                            <span>S</span>
                          )}
                       </div>
                       <div>
                          <h4 className="text-xl font-black tracking-tight leading-tight uppercase">{profile.name}</h4>
                          <span className="px-2 py-0.5 bg-brand-500/30 rounded-lg text-[8px] font-black uppercase tracking-widest border border-white/20">
                             {profile.type}
                          </span>
                       </div>
                    </div>
                    <div className="text-right">
                       <p className="text-[10px] font-black tracking-widest opacity-60 uppercase">NIB Registered</p>
                       <p className="text-[12px] font-mono font-bold tracking-tighter">{profile.nib}</p>
                    </div>
                 </div>

                 <div className="relative space-y-4">
                    <div className="flex items-center gap-2 opacity-80">
                       <MapPin size={12} className="shrink-0" />
                       <p className="text-[11px] font-medium leading-tight truncate">{profile.address}, {profile.city}</p>
                    </div>
                    
                    <div className="flex items-end justify-between pt-4 border-t border-white/10">
                       <div className="flex items-center gap-4">
                          {profile.ownerPhoto ? (
                             <img src={profile.ownerPhoto} className="w-12 h-12 rounded-xl object-cover ring-2 ring-white/20" />
                          ) : (
                             <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center text-white font-bold ring-2 ring-white/20">
                                {profile.ownerName ? profile.ownerName.charAt(0).toUpperCase() : 'U'}
                             </div>
                          )}
                          <div>
                             <p className="text-[10px] font-black uppercase tracking-widest opacity-60">{profile.ownerRole}</p>
                             <p className="text-sm font-black">{profile.ownerName}</p>
                          </div>
                       </div>
                       <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                          <CheckCircle2 size={24} className="text-brand-300" />
                       </div>
                    </div>
                 </div>
              </div>
           </div>

           {/* Receipt Stub Preview */}
           <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-[2.5rem] p-8 space-y-6 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-slate-200 via-slate-300 to-slate-200"></div>
              <div className="text-center space-y-1 text-slate-400">
                 {profile.logo ? (
                    <img src={profile.logo} className="w-12 h-12 mx-auto mb-2 grayscale opacity-40 object-contain" />
                 ) : (
                    <Store size={24} className="mx-auto mb-2 opacity-50" />
                 )}
                 <h5 className="font-black text-slate-800 uppercase tracking-tighter">{profile.name}</h5>
                 <p className="text-[9px] text-slate-400 font-bold">{profile.address}</p>
                 <p className="text-[9px] text-slate-400 font-bold">{profile.phone}</p>
              </div>

              <div className="border-y border-dashed border-slate-300 py-3 space-y-3">
                 <div className="flex justify-between text-[10px] font-bold text-slate-600">
                    <span>Menu Andalan x1</span>
                    <span>Rp 45.000</span>
                 </div>
                 <div className="flex justify-between text-[10px] font-black text-slate-900 pt-2 border-t border-slate-200">
                    <span>TOTAL</span>
                    <span>Rp 45.000</span>
                 </div>
              </div>

              <div className="text-center space-y-2">
                 <p className="text-[10px] font-bold text-slate-400 italic">"{profile.receiptFooter}"</p>
                 <div className="flex flex-col items-center gap-1 opacity-20 grayscale">
                    <Building2 size={24} />
                    <span className="text-[8px] font-black tracking-widest uppercase">Certified by SiFinance</span>
                 </div>
              </div>

              <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-white rounded-full border border-slate-200"></div>
              <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-white rounded-full border border-slate-200"></div>
           </div>
        </div>
      </div>

      {/* Toast Notification */}
      <AnimatePresence>
        {showToast && (
          <motion.div 
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-8 py-4 bg-emerald-600 text-white rounded-2xl shadow-2xl shadow-emerald-900/40"
          >
            <CheckCircle2 size={20} />
            <span className="font-black text-sm uppercase tracking-widest">Berhasil Disimpan</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CompanyProfile;
