import React from 'react';
import { 
  LayoutDashboard, 
  ShoppingCart, 
  Package, 
  Users, 
  PieChart, 
  Settings, 
  TrendingUp, 
  TrendingDown,
  DollarSign,
  Plus,
  Search,
  Bell,
  Menu,
  X,
  Sparkles,
  LogOut,
  Landmark,
  Truck,
  ReceiptText
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useStore } from '../context/StoreContext';

const Logo = () => {
  const { companyProfile } = useStore();
  return (
    <div className="flex items-center gap-2 mb-10 group cursor-pointer">
      <div className="relative">
        <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-white shadow-lg border border-slate-100 group-hover:scale-110 transition-transform duration-500 overflow-hidden p-1.5">
          {companyProfile.logo ? (
            <img src={companyProfile.logo} alt="Logo" className="w-full h-full object-contain" />
          ) : (
            <span className="text-brand-600 font-bold text-2xl">S</span>
          )}
        </div>
        <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-white rounded-lg shadow-sm flex items-center justify-center border border-slate-100">
          <div className="w-3 h-3 bg-brand-500 rounded-sm animate-pulse" />
        </div>
      </div>
      <div className="flex flex-col">
        <span className="text-lg font-black font-display tracking-tight text-slate-900 leading-none">
          {companyProfile.name.split(' ')[0]}
          <span className="text-brand-600">{companyProfile.name.split(' ').slice(1).join(' ')}</span>
        </span>
        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-1">SME Solutions</span>
      </div>
    </div>
  );
};

const SidebarItem = ({ icon: Icon, label, path, active }: { icon: any, label: string, path: string, active: boolean, key?: string }) => (
  <Link to={path}>
    <div className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-300 group ${
      active 
        ? 'bg-gradient-brand text-white shadow-xl shadow-brand-500/20 scale-[1.02]' 
        : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
    }`}>
      <Icon size={20} className={active ? 'text-white' : 'text-slate-400 group-hover:text-brand-600 transition-colors'} />
      <span className="font-semibold">{label}</span>
    </div>
  </Link>
);

export const Layout = ({ children }: { children: React.ReactNode }) => {
  const [isSidebarOpen, setSidebarOpen] = React.useState(window.innerWidth >= 1024);
  const location = useLocation();

  React.useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setSidebarOpen(true);
      } else {
        setSidebarOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  React.useEffect(() => {
    if (window.innerWidth < 1024) {
      setSidebarOpen(false);
    }
  }, [location]);

  const { t } = useLanguage();
  const { companyProfile } = useStore();

  const menuItems = [
    { icon: LayoutDashboard, label: t('dashboard'), path: '/' },
    { icon: ShoppingCart, label: t('pos'), path: '/pos' },
    { icon: Package, label: t('inventory'), path: '/inventory' },
    { icon: Truck, label: t('suppliers'), path: '/suppliers' },
    { icon: Sparkles, label: t('ai'), path: '/ai' },
    { icon: Landmark, label: t('tax'), path: '/tax' },
    { icon: Users, label: t('employees'), path: '/employees' },
    { icon: ReceiptText, label: 'Jurnal & Biaya', path: '/accounting' },
    { icon: PieChart, label: t('reports'), path: '/reports' },
    { icon: Settings, label: t('settings'), path: '/settings' },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50 selection:bg-brand-500 selection:text-white">
      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-white border-r border-slate-100 transition-all duration-500 lg:relative lg:translate-x-0 ${
        isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="flex flex-col h-full p-8">
          <Logo />

          <nav className="flex-1 space-y-2">
            {menuItems.map((item) => (
              <SidebarItem 
                key={item.path}
                icon={item.icon}
                label={item.label}
                path={item.path}
                active={location.pathname === item.path}
              />
            ))}
          </nav>

          <div className="mt-auto relative overflow-hidden p-6 rounded-[2rem] bg-gradient-to-br from-brand-600 to-brand-800 text-white shadow-2xl shadow-brand-500/20">
            <div className="absolute -right-8 -top-8 w-24 h-24 bg-white/10 rounded-full blur-2xl" />
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-3">
                <div className="p-1.5 bg-white/20 backdrop-blur-md rounded-lg">
                  <Sparkles size={16} />
                </div>
                <span className="text-xs font-black uppercase tracking-[0.2em]">AI Assistant</span>
              </div>
              <p className="text-xs text-brand-50 leading-relaxed mb-4 font-medium">
                {t('ai_desc')}
              </p>
              <Link to="/ai">
                <button className="w-full py-2.5 bg-white text-brand-600 rounded-xl text-xs font-black shadow-lg hover:bg-brand-50 transition-all active:scale-95">
                  Analisa Sekarang
                </button>
              </Link>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 bg-slate-50/50">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-white/70 backdrop-blur-xl border-b border-slate-100/50 px-4 md:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSidebarOpen(!isSidebarOpen)} 
              className="lg:hidden p-2.5 bg-white text-slate-500 hover:bg-slate-50 rounded-xl transition-all shadow-sm border border-slate-200"
            >
              <Menu size={20} />
            </button>
            <div className="relative hidden md:block">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder={t('search_placeholder')} 
                className="pl-12 pr-6 py-3 bg-slate-100/50 border-transparent rounded-2xl text-sm focus:bg-white focus:ring-2 focus:ring-brand-500/20 transition-all w-80 outline-none"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-xl relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-8 w-px bg-slate-200 mx-2"></div>
            <div className="flex items-center gap-3 pl-2">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold text-slate-900 leading-none">{companyProfile.name}</p>
                <p className="text-xs text-slate-500 mt-1">{companyProfile.ownerRole}</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center border-2 border-white shadow-sm overflow-hidden text-slate-400 font-bold">
                {companyProfile.ownerPhoto ? (
                  <img src={companyProfile.ownerPhoto} alt="User Avatar" className="w-full h-full object-cover" />
                ) : (
                  companyProfile.ownerName ? companyProfile.ownerName.charAt(0).toUpperCase() : 'U'
                )}
              </div>
              <button 
                onClick={() => {
                  localStorage.removeItem('isAuthenticated');
                  window.location.href = '/login';
                }}
                className="p-2.5 text-rose-500 hover:bg-rose-50 rounded-xl transition-all ml-1 group"
                title="Log Out"
              >
                <LogOut size={20} className="group-hover:scale-110 transition-transform" />
              </button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-6">
          {children}
        </div>
      </main>
    </div>
  );
};
