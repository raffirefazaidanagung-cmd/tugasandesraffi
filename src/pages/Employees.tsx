import React, { useState } from 'react';
import { 
  Users, 
  Search, 
  Plus, 
  Phone, 
  Mail, 
  Clock, 
  Calendar,
  MoreHorizontal,
  ChevronRight,
  ShieldCheck,
  Briefcase,
  Download,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

import { useStore } from '../context/StoreContext';
import { Employee } from '../types';

const Employees = () => {
  const { employees, addEmployee, companyProfile } = useStore();
  const [searchQuery, setSearchQuery] = React.useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  // Form state
  const [newEmployee, setNewEmployee] = useState({
    name: '',
    role: 'Cashier',
    shift: 'Morning',
    status: 'Active' as 'Active' | 'On Leave' | 'Inactive'
  });

  const filteredEmployees = employees.filter(emp => 
    emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    emp.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddEmployee = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const employee: Employee = {
      id: Date.now(),
      ...newEmployee,
      image: `https://api.dicebear.com/7.x/avataaars/svg?seed=${newEmployee.name}`
    };

    setTimeout(() => {
      addEmployee(employee);
      setIsModalOpen(false);
      setNewEmployee({ name: '', role: 'Cashier', shift: 'Morning', status: 'Active' });
      setLoading(false);
    }, 500);
  };

  const activeCount = employees.filter(e => e.status === 'Active').length;
  const onLeaveCount = employees.filter(e => e.status === 'On Leave').length;

  const exportPDF = () => {
    const doc = new jsPDF();
    
    // Header
    doc.setFontSize(20);
    doc.setTextColor(16, 185, 129); // brand-500
    doc.text(`Daftar Karyawan - ${companyProfile.name}`, 14, 22);
    
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(`Dicetak pada: ${new Date().toLocaleString()}`, 14, 30);

    // Summary
    doc.setFontSize(14);
    doc.setTextColor(0);
    doc.text('Ringkasan Tim', 14, 45);
    
    const summaryData = [
      ['Total Karyawan', employees.length.toString()],
      ['Hadir (Active)', activeCount.toString()],
      ['Izin / Cuti', onLeaveCount.toString()]
    ];

    autoTable(doc, {
      startY: 50,
      head: [['Kategori', 'Jumlah']],
      body: summaryData,
      theme: 'grid',
      headStyles: { fillColor: [16, 185, 129] }
    });

    // Employees Table
    const lastY = (doc as any).lastAutoTable.finalY;
    doc.text('Daftar Karyawan Lengkap', 14, lastY + 15);
    
    const tableData = employees.map(emp => [
      emp.name,
      emp.role,
      emp.shift,
      emp.status,
      '2024-01-01'
    ]);

    autoTable(doc, {
      startY: lastY + 20,
      head: [['Nama', 'Jabatan', 'Shift', 'Status', 'Tgl Bergabung']],
      body: tableData,
      theme: 'striped',
      headStyles: { fillColor: [30, 41, 59] } // slate-800
    });

    doc.save(`Karyawan_TokoBerkah_${new Date().toISOString().split('T')[0]}.pdf`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Manajemen Karyawan</h1>
          <p className="text-slate-500 mt-1">Kelola tim dan jadwal kerja toko Anda.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={exportPDF}
            className="p-2.5 rounded-xl border border-slate-200 bg-white text-slate-500 hover:bg-slate-50 transition-colors"
            title="Export PDF"
          >
            <Download size={20} />
          </button>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="px-5 py-2.5 rounded-xl bg-brand-600 text-white font-semibold text-sm hover:bg-brand-700 shadow-lg shadow-brand-100 transition-all flex items-center gap-2"
          >
            <Plus size={18} />
            Tambah Karyawan
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-[2.5rem] shadow-2xl overflow-hidden"
            >
              <div className="p-8">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-brand-50 text-brand-600 rounded-2xl flex items-center justify-center">
                      <Plus size={24} />
                    </div>
                    <div>
                      <h2 className="text-xl font-black text-slate-900 tracking-tight">Tambah Karyawan Baru</h2>
                      <p className="text-sm text-slate-500 font-medium">Lengkapi data profil karyawan baru</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setIsModalOpen(false)}
                    className="w-10 h-10 rounded-xl bg-slate-50 text-slate-400 flex items-center justify-center hover:bg-slate-100 hover:text-slate-600 transition-all"
                  >
                    <X size={20} />
                  </button>
                </div>

                <form onSubmit={handleAddEmployee} className="space-y-6">
                  <div className="grid grid-cols-1 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-black text-slate-400 uppercase tracking-widest pl-1">Nama Lengkap</label>
                      <input 
                        required
                        type="text" 
                        value={newEmployee.name}
                        onChange={(e) => setNewEmployee({...newEmployee, name: e.target.value})}
                        placeholder="Contoh: Andi Saputra"
                        className="w-full px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-semibold focus:bg-white focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all outline-none"
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest pl-1">Jabatan</label>
                        <select 
                          value={newEmployee.role}
                          onChange={(e) => setNewEmployee({...newEmployee, role: e.target.value})}
                          className="w-full px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-semibold focus:bg-white focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all outline-none appearance-none"
                        >
                          <option value="Cashier">Kasir</option>
                          <option value="Barista">Barista</option>
                          <option value="Junior Barista">Junior Barista</option>
                          <option value="Head Barista">Head Barista</option>
                          <option value="Store Manager">Manager</option>
                          <option value="Kitchen">Kitchen</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest pl-1">Shift</label>
                        <select 
                          value={newEmployee.shift}
                          onChange={(e) => setNewEmployee({...newEmployee, shift: e.target.value})}
                          className="w-full px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-semibold focus:bg-white focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all outline-none appearance-none"
                        >
                          <option value="Morning">Morning (08:00 - 16:00)</option>
                          <option value="Evening">Evening (16:00 - 00:00)</option>
                          <option value="Full Day">Full Day</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-black text-slate-400 uppercase tracking-widest pl-1">Status Awal</label>
                      <select 
                        value={newEmployee.status}
                        onChange={(e) => setNewEmployee({...newEmployee, status: e.target.value as any})}
                        className="w-full px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-semibold focus:bg-white focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all outline-none appearance-none"
                      >
                        <option value="Active">Aktif</option>
                        <option value="On Leave">Cuti / Izin</option>
                        <option value="Inactive">Non-Aktif</option>
                      </select>
                    </div>
                  </div>

                  <div className="pt-4 flex gap-3">
                    <button 
                      type="button"
                      onClick={() => setIsModalOpen(false)}
                      className="flex-1 py-4 bg-slate-50 text-slate-500 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-100 transition-all"
                    >
                      Batal
                    </button>
                    <button 
                      disabled={loading}
                      type="submit"
                      className="flex-[2] py-4 bg-brand-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-brand-700 shadow-xl shadow-brand-200 transition-all flex items-center justify-center gap-2 group"
                    >
                      {loading ? (
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <>
                          <Plus size={18} className="group-hover:rotate-90 transition-transform" />
                          Simpan Karyawan
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Karyawan', value: employees.length.toString(), icon: Users, color: 'bg-brand-50 text-brand-600' },
          { label: 'Hadir Hari Ini', value: `${activeCount}/${employees.length}`, icon: Clock, color: 'bg-emerald-50 text-emerald-600' },
          { label: 'Izin / Cuti', value: onLeaveCount.toString(), icon: Calendar, color: 'bg-amber-50 text-amber-600' },
          { label: 'Perlu Review', value: '1', icon: ShieldCheck, color: 'bg-indigo-50 text-indigo-600' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
            <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center`}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">{stat.label}</p>
              <h4 className="text-xl font-bold text-slate-900">{stat.value}</h4>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/30">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Cari karyawan berdasarkan nama atau jabatan..." 
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-500 transition-all shadow-sm outline-none"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredEmployees.map((emp) => (
            <motion.div 
              key={emp.id}
              whileHover={{ y: -4 }}
              className="p-6 rounded-2xl border border-slate-100 bg-white hover:shadow-xl hover:border-brand-100 transition-all group cursor-pointer"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-slate-100 border-2 border-white shadow-sm overflow-hidden">
                    <img src={emp.image || `https://api.dicebear.com/7.x/avataaars/svg?seed=${emp.name}`} alt={emp.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 group-hover:text-brand-600 transition-colors">{emp.name}</h4>
                    <p className="text-sm text-slate-500 flex items-center gap-1">
                      <Briefcase size={14} className="text-slate-400" />
                      {emp.role}
                    </p>
                  </div>
                </div>
                <button className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-50">
                  <MoreHorizontal size={20} />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="p-3 bg-slate-50 rounded-xl">
                  <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1">Shift Kerja</p>
                  <p className="text-sm font-semibold text-slate-700">{emp.shift}</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl">
                  <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1">Status</p>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    emp.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                  }`}>
                    {emp.status}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <div className="flex items-center gap-2">
                  <button className="p-2 bg-brand-50 text-brand-600 rounded-lg hover:bg-brand-100 transition-colors">
                    <Phone size={16} />
                  </button>
                  <button className="p-2 bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-100 transition-colors">
                    <Mail size={16} />
                  </button>
                </div>
                <button className="text-xs font-bold text-brand-600 flex items-center gap-1 hover:underline">
                  Profil Lengkap
                  <ChevronRight size={14} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Employees;
