import React, { useMemo } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Users, 
  Package, 
  ArrowRight,
  ShoppingBag,
  Sparkles,
  Search,
  ShoppingCart,
  AlertCircle
} from 'lucide-react';
import { motion } from 'motion/react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Link } from 'react-router-dom';

import { useStore } from '../context/StoreContext';
import { useLanguage } from '../context/LanguageContext';

const Dashboard = () => {
  const { orders, inventory } = useStore();
  const { t } = useLanguage();

  // Calculate stats
  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  const totalOrders = orders.length;
  const activeItemsCount = inventory.length;
  const growthIndex = 94.2; // Simulated or calculated from past week
  
  // Calculate top products
  const productSales = useMemo(() => {
    const sales: { [key: string]: { name: string, qty: number, total: number, image: string } } = {};
    orders.forEach(order => {
      order.items.forEach(item => {
        if (!sales[item.id]) {
          sales[item.id] = { name: item.name, qty: 0, total: 0, image: item.image || '' };
        }
        sales[item.id].qty += item.qty;
        sales[item.id].total += item.price * item.qty;
      });
    });
    return Object.values(sales).sort((a, b) => b.qty - a.qty).slice(0, 4);
  }, [orders]);

  // Prepare chart data for last 7 days (simplified)
  const days = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
  const chartData = days.map(day => {
    // In a real app, match the timestamp date to the day
    const dayOrders = orders.filter(o => {
      const date = new Date(o.timestamp);
      return days[date.getDay()] === day;
    });
    const omzet = dayOrders.reduce((sum, o) => sum + o.total, 0);
    return { name: day, omzet: omzet || Math.random() * 50000 }; // Random fallback for empty days in demo
  });

  return (
    <div className="space-y-10 pb-12 px-2">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Update: Now</span>
          </div>
          <h1 className="text-4xl font-display font-black text-slate-900 tracking-tight leading-none">{t('market_intelligence')}</h1>
          <p className="text-slate-500 mt-2 font-medium">{t('welcome_message')}</p>
        </motion.div>
        
        <div className="flex items-center gap-4">
          <Link to="/reports">
            <button className="px-6 py-3.5 rounded-[1.5rem] bg-white border border-slate-100 text-slate-600 font-black text-xs hover:bg-slate-50 shadow-sm transition-all active:scale-95 whitespace-nowrap">
              Snapshot Report
            </button>
          </Link>
          <Link to="/pos">
            <button className="px-6 py-3.5 rounded-[1.5rem] bg-gradient-brand text-white font-black text-xs hover:shadow-2xl hover:shadow-brand-500/30 transition-all flex items-center gap-2 active:scale-95 whitespace-nowrap">
              <ShoppingCart size={18} />
              Quick Transaction
            </button>
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: t('total_revenue'), value: `Rp ${(totalRevenue / 1000).toFixed(1)}k`, change: '+12.5%', icon: TrendingUp, color: 'brand' },
          { label: t('transactions'), value: totalOrders.toString(), change: '+8.2%', icon: ShoppingBag, color: 'slate' },
          { label: t('active_items'), value: activeItemsCount.toString(), change: '0%', icon: Package, color: 'slate' },
          { label: t('growth_index'), value: growthIndex.toString(), change: '+5.1%', icon: Users, color: 'slate' },
        ].map((stat, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={i} 
            className="stat-card group relative overflow-hidden"
          >
            <div className={`absolute top-0 right-0 w-24 h-24 blur-3xl opacity-10 transition-opacity group-hover:opacity-20 ${
              stat.color === 'brand' ? 'bg-brand-500' : 'bg-slate-500'
            }`} />
            <div className="flex items-center justify-between mb-4 relative z-10">
              <div className={`p-3.5 rounded-2xl ${
                stat.color === 'brand' ? 'bg-brand-50 text-brand-600' : 'bg-slate-50 text-slate-500'
              }`}>
                <stat.icon size={20} />
              </div>
              <span className={`text-[10px] font-black px-3 py-1.5 rounded-xl ${
                stat.change.startsWith('+') ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
              }`}>
                {stat.change}
              </span>
            </div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] relative z-10">{stat.label}</p>
            <h3 className="text-3xl font-black text-slate-900 mt-1 tracking-tight relative z-10">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-brand-50/50 rounded-full blur-[100px] -mr-40 -mt-40" />
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 relative z-10">
            <div>
              <h3 className="text-2xl font-black text-slate-900 tracking-tight leading-none">{t('revenue_stream')}</h3>
              <p className="text-xs text-slate-400 font-bold mt-2 uppercase tracking-widest">{t('realtime_analytics')}</p>
            </div>
            <div className="flex items-center gap-2 bg-slate-100/50 p-1.5 rounded-2xl border border-slate-100 shadow-inner">
              <button className="px-5 py-2 bg-white text-brand-600 rounded-xl text-[10px] font-black shadow-sm uppercase tracking-widest">7 Days</button>
              <button className="px-5 py-2 text-slate-400 hover:text-slate-600 rounded-xl text-[10px] font-black transition-all uppercase tracking-widest">30 Days</button>
            </div>
          </div>
          
          <div className="h-[380px] w-full relative z-10">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorOmzet" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 800 }}
                  dy={20}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 800 }}
                  width={30}
                />
                <Tooltip 
                  cursor={{ stroke: '#22c55e', strokeWidth: 2, strokeDasharray: '5 5' }}
                  contentStyle={{ 
                    borderRadius: '24px', 
                    border: 'none', 
                    boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.15)',
                    padding: '20px'
                  }} 
                />
                <Area 
                  type="monotone" 
                  dataKey="omzet" 
                  stroke="#22c55e" 
                  strokeWidth={4}
                  fillOpacity={1} 
                  fill="url(#colorOmzet)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="flex flex-col gap-8">
          <div className="bg-gradient-to-br from-brand-600 to-brand-800 p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden group">
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
            <div className="relative z-10 h-full flex flex-col">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-xl rounded-2xl flex items-center justify-center mb-6 border border-white/20">
                <Sparkles size={24} className="text-brand-200" />
              </div>
              <h3 className="text-2xl font-black mb-4 tracking-tight leading-none">{t('smart_assistant')}</h3>
              <p className="text-sm font-medium text-brand-100 leading-relaxed mb-10">
                AI kami mendeteksi peluang peningkatan profit sebesar 12% minggu depan.
              </p>
              
              <Link to="/ai" className="mt-auto">
                <button className="w-full py-4 bg-white text-brand-700 rounded-2xl font-black text-xs shadow-xl hover:bg-brand-50 transition-all active:scale-[0.98] flex items-center justify-center gap-2 uppercase tracking-widest">
                  Analisa Detail
                  <ArrowRight size={16} />
                </button>
              </Link>
            </div>
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col flex-1 overflow-hidden">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-lg font-black text-slate-900 tracking-tight">Menu Terlaris</h3>
              <Link to="/pos/products" className="text-[10px] font-bold text-brand-600 uppercase tracking-widest hover:underline">Kelola</Link>
            </div>
            <div className="space-y-5">
              {productSales.length > 0 ? productSales.map((p, i) => (
                <div key={i} className="flex items-center gap-4">
                   <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 overflow-hidden flex-shrink-0">
                      {p.image ? <img src={p.image} className="w-full h-full object-cover" /> : <Package size={20} className="text-slate-200 mx-auto mt-3" />}
                   </div>
                   <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-black text-slate-900 leading-none truncate">{p.name}</h4>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">{p.qty} terjual</span>
                        <span className="text-[10px] font-bold text-slate-400">Rp {p.total.toLocaleString('id-ID')}</span>
                      </div>
                   </div>
                </div>
              )) : (
                <div className="text-center py-4">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Belum ada penjualan</p>
                </div>
              )}
            </div>
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col flex-1 overflow-hidden">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-lg font-black text-slate-900 tracking-tight">{t('recent_activity')}</h3>
              <button className="text-[10px] font-black text-brand-600 uppercase tracking-widest hover:underline">Full Log</button>
            </div>
            <div className="space-y-6 overflow-y-auto pr-2 scrollbar-none">
              {orders.slice(0, 3).map((order, i) => (
                <div key={i} className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-110 bg-emerald-50 text-emerald-600">
                    <ShoppingCart size={20} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-black text-slate-900 leading-none">POS Transaction</h4>
                    <p className="text-[10px] text-slate-400 mt-2 font-bold truncate">Order #{order.id.slice(-6)} • {order.items.length} Items</p>
                  </div>
                  <span className="text-[10px] font-black text-slate-300 uppercase shrink-0">Now</span>
                </div>
              ))}
              {orders.length === 0 && (
                <div className="text-center py-4">
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">No activities today</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
