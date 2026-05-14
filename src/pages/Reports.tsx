import React from 'react';
import { 
  PieChart as ChartIcon, 
  TrendingUp, 
  Calendar, 
  Download, 
  ArrowUpRight, 
  ArrowDownRight,
  Filter
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  Legend
} from 'recharts';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

import { useStore } from '../context/StoreContext';

const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6'];

const Reports = () => {
  const { orders, companyProfile, products, expenses } = useStore();

  const totalOmzet = orders.reduce((acc, order) => acc + order.total, 0);
  const totalTransactions = orders.length;

  const totalCost = React.useMemo(() => {
    return orders.reduce((acc, order) => {
      const orderCost = order.items.reduce((sum, item) => sum + (item.costPrice || 0) * item.qty, 0);
      return acc + orderCost;
    }, 0);
  }, [orders]);

  const grossProfit = totalOmzet - totalCost;
  const totalExpense = expenses.reduce((acc, expense) => acc + expense.amount, 0);
  const netProfit = grossProfit - totalExpense;
  const averageMargin = totalOmzet > 0 ? (netProfit / totalOmzet) * 100 : 0;

  const exportPDF = () => {
    const doc = new jsPDF();
    
    // Header
    doc.setFontSize(20);
    doc.setTextColor(16, 185, 129); // brand-500
    doc.text(`Laporan Keuangan - ${companyProfile.name}`, 14, 22);
    
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(`Dicetak pada: ${new Date().toLocaleString()}`, 14, 30);

    // Summary
    doc.setFontSize(14);
    doc.setTextColor(0);
    doc.text('Ringkasan Performa (7 Hari Terakhir)', 14, 45);
    
    const summaryData = [
      ['Total Pendapatan', `Rp ${totalOmzet.toLocaleString()}`],
      ['Total HPP (Modal)', `Rp ${totalCost.toLocaleString()}`],
      ['Laba Kotor', `Rp ${grossProfit.toLocaleString()}`],
      ['Biaya Operasional', `Rp ${totalExpense.toLocaleString()}`],
      ['Laba Bersih', `Rp ${netProfit.toLocaleString()}`],
      ['Margin Bersih %', `${averageMargin.toFixed(1)}%`]
    ];

    autoTable(doc, {
      startY: 50,
      head: [['Metric', 'Value']],
      body: summaryData,
      theme: 'grid',
      headStyles: { fillColor: [16, 185, 129] }
    });

    // Transactions Table
    const lastY = (doc as any).lastAutoTable.finalY;
    doc.text('Daftar Transaksi', 14, lastY + 15);
    
    const tableData = orders.map(trx => [
      `TRX-${trx.id.substring(0, 8)}`,
      trx.paymentMethod,
      'Success',
      `Rp ${trx.total.toLocaleString()}`,
      new Date(trx.timestamp).toLocaleString('id-ID')
    ]);

    autoTable(doc, {
      startY: lastY + 20,
      head: [['ID', 'Metode', 'Status', 'Total', 'Tanggal']],
      body: tableData,
      theme: 'striped',
      headStyles: { fillColor: [30, 41, 59] } // slate-800
    });

    const safeName = companyProfile.name.replace(/[^a-z0-9]/gi, '_').toLowerCase();
    doc.save(`Laporan_Keuangan_${safeName}_${new Date().toISOString().split('T')[0]}.pdf`);
  };
  
  // Group by category (need to map products from items)
  const categoryMap: { [key: string]: number } = {};
  orders.forEach(order => {
    order.items.forEach(item => {
      categoryMap[item.category] = (categoryMap[item.category] || 0) + (item.price * item.qty);
    });
  });

  const categoryData = Object.entries(categoryMap).map(([name, value]) => ({ name, value }));

  // Last 7 days data for chart
  const last7Days = [...Array(7)].map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - i);
    return d.toISOString().split('T')[0];
  }).reverse();

  const salesData = last7Days.map(date => {
    const dayOrders = orders.filter(o => o.timestamp.startsWith(date));
    const dayOmzet = dayOrders.reduce((acc, o) => acc + o.total, 0);
    const dayCost = dayOrders.reduce((acc, o) => acc + o.items.reduce((sum, item) => sum + (item.costPrice || 0) * item.qty, 0), 0);
    
    return {
      month: new Date(date).toLocaleDateString('id-ID', { weekday: 'short' }),
      sales: parseFloat((dayOmzet / 1000).toFixed(1)),
      profit: parseFloat(((dayOmzet - dayCost) / 1000).toFixed(1))
    };
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Laporan Keuangan</h1>
          <p className="text-slate-500 mt-1">Analisa performa bisnis Anda secara mendalam.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-medium text-slate-600 shadow-sm">
            <Calendar size={18} className="text-slate-400" />
            7 Hari Terakhir
          </div>
          <button 
            onClick={exportPDF}
            className="px-5 py-2.5 rounded-xl bg-brand-600 text-white font-semibold text-sm hover:bg-brand-700 shadow-lg shadow-brand-100 transition-all flex items-center gap-2"
          >
            <Download size={18} />
            Export PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Total Pendapatan', value: `Rp ${totalOmzet.toLocaleString()}`, change: '+14.5%', positive: true },
          { label: 'Laba Kotor', value: `Rp ${grossProfit.toLocaleString()}`, change: `HPP: Rp ${totalCost.toLocaleString()}`, positive: true },
          { label: 'Biaya Operasional', value: `Rp ${totalExpense.toLocaleString()}`, change: 'Buku Besar', positive: false },
          { label: 'Laba Bersih', value: `Rp ${netProfit.toLocaleString()}`, change: `Margin: ${averageMargin.toFixed(1)}%`, positive: netProfit >= 0 },
        ].map((item, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <p className="text-sm font-medium text-slate-500 mb-2">{item.label}</p>
            <div className="flex items-end justify-between">
              <h3 className="text-2xl font-bold text-slate-900">{item.value}</h3>
              <div className={`flex items-center gap-1 text-sm font-bold ${item.positive ? 'text-emerald-500' : 'text-rose-500'}`}>
                {item.change}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-slate-900">Performa Transaksi</h3>
            <button className="p-2 hover:bg-slate-50 rounded-lg transition-colors text-slate-400">
              <Filter size={18} />
            </button>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} width={30} />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} 
                />
                <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                <Bar dataKey="sales" name="Penjualan (Ribu)" fill="#10b981" radius={[4, 4, 0, 0]} barSize={30} />
                <Bar dataKey="profit" name="Profit (Ribu)" fill="#059669" radius={[4, 4, 0, 0]} barSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-slate-900">Distribusi Kategori</h3>
            <button className="px-3 py-1 text-xs font-semibold text-brand-600 bg-brand-50 rounded-full">
              Lihat Detail
            </button>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                   contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} 
                />
                <Legend verticalAlign="bottom" align="center" iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h3 className="text-lg font-bold text-slate-900">Transaksi Terakhir</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[700px]">
            <thead>
              <tr className="bg-slate-50/50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                <th className="px-6 py-4">ID Transaksi</th>
                <th className="px-6 py-4">Metode</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Total</th>
                <th className="px-6 py-4">Tanggal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {orders.slice().reverse().map((trx) => (
                <tr key={trx.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 font-semibold text-slate-900">TRX-{trx.id.substring(0, 8)}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{trx.paymentMethod}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-600`}>
                      Success
                    </span>
                  </td>
                  <td className="px-6 py-4 font-bold text-slate-900">Rp {trx.total.toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm text-slate-500">{new Date(trx.timestamp).toLocaleString('id-ID', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: 'short' })}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Reports;
