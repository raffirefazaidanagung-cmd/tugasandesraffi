import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'id' | 'en';

interface Translations {
  [key: string]: {
    [key: string]: string;
  };
}

const translations: Translations = {
  id: {
    dashboard: 'Dashboard',
    pos: 'Kasir (POS)',
    inventory: 'Inventori',
    ai: 'SiFinance AI',
    employees: 'Karyawan',
    reports: 'Laporan',
    settings: 'Pengaturan',
    tax: 'Pajak',
    suppliers: 'Supplier',
    welcome_message: 'Selamat pagi, tim Toko Berkah. Berikut performa ekosistem Anda.',
    total_revenue: 'Total Omzet',
    transactions: 'Transaksi',
    active_items: 'Item Aktif',
    growth_index: 'Indeks Pertumbuhan',
    revenue_stream: 'Aliran Pendapatan',
    realtime_analytics: 'Analisa performa real-time',
    smart_assistant: 'Asisten Cerdas',
    recent_activity: 'Aktivitas Terbaru',
    logout: 'Keluar Sesi',
    language: 'Bahasa',
    search_placeholder: 'Cari transaksi, produk...',
    upgrade_pro: 'Upgrade Sekarang',
    market_intelligence: 'Kecerdasan Pasar',
    ai_desc: 'Optimization tips and more.',
  },
  en: {
    dashboard: 'Dashboard',
    pos: 'Cashier (POS)',
    inventory: 'Inventory',
    ai: 'SiFinance AI',
    employees: 'Employees',
    reports: 'Reports',
    settings: 'Settings',
    tax: 'Tax',
    suppliers: 'Suppliers',
    welcome_message: 'Good morning, Toko Berkah team. Here is your ecosystem performance.',
    total_revenue: 'Total Revenue',
    transactions: 'Transactions',
    active_items: 'Active Items',
    growth_index: 'Growth Index',
    revenue_stream: 'Revenue Stream',
    realtime_analytics: 'Real-time performance analytics',
    smart_assistant: 'Smart Assistant',
    recent_activity: 'Recent Activity',
    logout: 'Log Out',
    language: 'Language',
    search_placeholder: 'Search transactions, products...',
    upgrade_pro: 'Upgrade Now',
    market_intelligence: 'Market Intelligence',
    ai_desc: 'Optimize stock and revenue with SiFinance smart assistant.',
  }
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('language');
    return (saved as Language) || 'id';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  const t = (key: string) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
