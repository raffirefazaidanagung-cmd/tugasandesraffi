import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, InventoryItem, Order, Employee, Supplier, PurchaseOrder, CompanyProfile, OpeningBalance, TaxSettings, StoreSettings, Expense } from '../types';

interface StoreContextType {
  products: Product[];
  inventory: InventoryItem[];
  orders: Order[];
  employees: Employee[];
  suppliers: Supplier[];
  purchaseOrders: PurchaseOrder[];
  expenses: Expense[];
  companyProfile: CompanyProfile;
  openingBalance: OpeningBalance | null;
  taxSettings: TaxSettings | null;
  storeSettings: StoreSettings | null;
  setupComplete: boolean;
  startDate: string | null;
  addOrder: (order: Order) => void;
  updateInventory: (id: number, stock: number) => void;
  addInventoryItem: (item: InventoryItem) => void;
  removeInventoryItem: (id: number) => void;
  updateEmployee: (employee: Employee) => void;
  addEmployee: (employee: Employee) => void;
  addPurchaseOrder: (po: PurchaseOrder) => void;
  addExpense: (expense: Expense) => void;
  deleteExpense: (id: string) => void;
  updateCompanyProfile: (profile: CompanyProfile) => void;
  addProduct: (product: Product) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  toggleProductStatus: (id: string, field: 'isActive' | 'isAvailable') => void;
  setOpeningBalance: (balance: OpeningBalance) => void;
  setTaxSettings: (settings: TaxSettings) => void;
  setStoreSettings: (settings: StoreSettings) => void;
  setInitialInventory: (items: InventoryItem[]) => void;
  completeSetup: (startDate: string) => void;
  resetSetup: () => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const initialProducts: Product[] = [
  { 
    id: 'PRD-L7X1J2A', 
    name: 'Kopi Susu Gula Aren', 
    category: 'Coffee', 
    price: 18000, 
    costPrice: 8500,
    stock: 50,
    minStock: 10,
    unit: 'Cup',
    isActive: true,
    isAvailable: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    image: 'https://images.unsplash.com/photo-1541167760496-162955ed8a9f?w=200&h=200&fit=crop' 
  },
  { 
    id: 'PRD-L7X1J2B', 
    name: 'Americano Ice', 
    category: 'Coffee', 
    price: 15000, 
    costPrice: 6000,
    stock: 100,
    minStock: 15,
    unit: 'Cup',
    isActive: true,
    isAvailable: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=200&h=200&fit=crop' 
  },
  { 
    id: 'PRD-L7X1J2C', 
    name: 'Matcha Latte', 
    category: 'Non-Coffee', 
    price: 22000, 
    costPrice: 12000,
    stock: 30,
    minStock: 5,
    unit: 'Cup',
    isActive: true,
    isAvailable: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    image: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=200&h=200&fit=crop' 
  },
  { 
    id: 'PRD-L7X1J2D', 
    name: 'Brownies Cokelat', 
    category: 'Snack', 
    price: 20000, 
    costPrice: 10000,
    stock: 20,
    minStock: 5,
    unit: 'Pcs',
    isActive: true,
    isAvailable: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=200&h=200&fit=crop' 
  },
  { 
    id: 'PRD-L7X1J2E', 
    name: 'Croissant Butter', 
    category: 'Snack', 
    price: 25000, 
    costPrice: 15000,
    stock: 15,
    minStock: 3,
    unit: 'Pcs',
    isActive: true,
    isAvailable: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=200&h=200&fit=crop' 
  },
];

const initialInventory: InventoryItem[] = [
  { id: 1, name: 'Kopi Arabika Toraja 1kg', stock: 15, unit: 'pcs', category: 'Raw Material', status: 'In Stock', price: 120000 },
  { id: 2, name: 'Susu UHT Full Cream 1L', stock: 5, unit: 'karton', category: 'Raw Material', status: 'Low Stock', price: 210000 },
  { id: 3, name: 'Cup Dingin 16oz', stock: 2, unit: 'dus', category: 'Packaging', status: 'Critical', price: 350000 },
  { id: 4, name: 'Paper Bag Medium', stock: 48, unit: 'pcs', category: 'Packaging', status: 'In Stock', price: 2500 },
  { id: 5, name: 'Gula Aren Cair 5L', stock: 8, unit: 'jerigen', category: 'Raw Material', status: 'In Stock', price: 150000 },
  { id: 6, name: 'Sedotan Bambu', stock: 120, unit: 'pcs', category: 'Supplies', status: 'In Stock', price: 1000 },
];

const initialEmployees: Employee[] = [
  { id: 1, name: 'Budi Santoso', role: 'Head Barista', status: 'Active', shift: 'Morning', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Budi' },
  { id: 2, name: 'Siti Aminah', role: 'Store Manager', status: 'Active', shift: 'Morning', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Siti' },
  { id: 3, name: 'Rian Hidayat', role: 'Junior Barista', status: 'Active', shift: 'Evening', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rian' },
  { id: 4, name: 'Dewi Lestari', role: 'Cashier', status: 'On Leave', shift: 'Morning', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Dewi' },
];

const initialSuppliers: Supplier[] = [
  { id: 1, name: 'PT Makmur Sejahtera', category: 'Sembako, Minuman', rating: 5, debt: 2500000, status: 'Lancar' },
  { id: 2, name: 'CV Beras Jaya', category: 'Beras, Palawija', rating: 4, debt: 8700000, status: 'Tertunggak' },
  { id: 3, name: 'UD Segar Selalu', category: 'Sayur, Buah', rating: 4, debt: 1250000, status: 'Lancar' },
];

const initialPurchaseOrders: PurchaseOrder[] = [
  { 
    id: 'PO-2023-0822', 
    supplierId: 1, 
    items: [{ name: 'Minyak Goreng 2L', qty: 10, price: 145000 }, { name: 'Gula Pasir 1kg', qty: 50, price: 14000 }],
    total: 2386500,
    status: 'Dikirim',
    timestamp: '2023-08-22T09:00:00Z'
  },
  { 
    id: 'PO-2023-0821', 
    supplierId: 2, 
    items: [{ name: 'Beras Premium 5kg', qty: 20, price: 65000 }],
    total: 1300000,
    status: 'Draft',
    timestamp: '2023-08-21T14:30:00Z'
  },
  { 
    id: 'PO-2023-0820', 
    supplierId: 3, 
    items: [{ name: 'Wortel 1kg', qty: 5, price: 12000 }],
    total: 60000,
    status: 'Diterima',
    timestamp: '2023-08-20T10:15:00Z'
  },
];

const initialExpenses: Expense[] = [
  { id: 'EXP-1', date: new Date().toISOString(), description: 'Bayar Listrik Bulan Ini', category: 'Listrik & Air', amount: 500000 },
  { id: 'EXP-2', date: new Date().toISOString(), description: 'Gaji Karyawan', category: 'Gaji Karyawan', amount: 2500000 },
  { id: 'EXP-3', date: new Date().toISOString(), description: 'Sewa Ruko', category: 'Sewa Tempat', amount: 1500000 },
];

const initialCompanyProfile: CompanyProfile = {
  name: 'Toko Berkah',
  type: 'Retail',
  nib: '1234567890123',
  npwp: '01.234.567.8-123.000',
  address: 'Jl. Raya Merdeka No. 88',
  city: 'Jakarta Selatan',
  province: 'DKI Jakarta',
  postalCode: '12345',
  phone: '021-5551234',
  email: 'info@tokoberkah.com',
  ownerName: 'Budi Santoso',
  ownerRole: 'Pemilik',
  ownerPhone: '081234567890',
  ownerEmail: 'budi@tokoberkah.com',
  ownerPhoto: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Budi',
  currency: 'IDR',
  numberFormat: 'id-ID',
  defaultTaxPct: 10,
  pphFinalPct: 0.5,
  logo: 'https://api.dicebear.com/7.x/initials/svg?seed=TB&backgroundColor=16a34a',
  receiptFooter: 'Terima kasih telah berkunjung!',
  operationalHours: {
    'Senin': { open: '08:00', close: '21:00', isClosed: false },
    'Selasa': { open: '08:00', close: '21:00', isClosed: false },
    'Rabu': { open: '08:00', close: '21:00', isClosed: false },
    'Kamis': { open: '08:00', close: '21:00', isClosed: false },
    'Jumat': { open: '08:00', close: '21:00', isClosed: false },
    'Sabtu': { open: '09:00', close: '22:00', isClosed: false },
    'Minggu': { open: '09:00', close: '22:00', isClosed: false },
  }
};

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('posProducts');
    return saved ? JSON.parse(saved) : initialProducts;
  });
  const [inventory, setInventory] = useState<InventoryItem[]>(() => {
    const saved = localStorage.getItem('inventory');
    return saved ? JSON.parse(saved) : initialInventory;
  });
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('orders');
    return saved ? JSON.parse(saved) : [];
  });
  const [employees, setEmployees] = useState<Employee[]>(() => {
    const saved = localStorage.getItem('employees');
    return saved ? JSON.parse(saved) : initialEmployees;
  });
  const [suppliers, setSuppliers] = useState<Supplier[]>(() => {
    const saved = localStorage.getItem('suppliers');
    return saved ? JSON.parse(saved) : initialSuppliers;
  });
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>(() => {
    const saved = localStorage.getItem('purchaseOrders');
    return saved ? JSON.parse(saved) : initialPurchaseOrders;
  });
  const [expenses, setExpenses] = useState<Expense[]>(() => {
    const saved = localStorage.getItem('expenses');
    return saved ? JSON.parse(saved) : initialExpenses;
  });
  const [companyProfile, setCompanyProfile] = useState<CompanyProfile>(() => {
    const saved = localStorage.getItem('storeProfile');
    return saved ? JSON.parse(saved) : initialCompanyProfile;
  });
  const [openingBalance, setOpeningBalanceState] = useState<OpeningBalance | null>(() => {
    const saved = localStorage.getItem('openingBalance');
    return saved ? JSON.parse(saved) : null;
  });
  const [taxSettings, setTaxSettingsState] = useState<TaxSettings | null>(() => {
    const saved = localStorage.getItem('taxSettings');
    return saved ? JSON.parse(saved) : null;
  });
  const [storeSettings, setStoreSettingsState] = useState<StoreSettings | null>(() => {
    const saved = localStorage.getItem('storeSettingsData');
    return saved ? JSON.parse(saved) : null;
  });
  const [setupComplete, setSetupComplete] = useState<boolean>(() => {
    return localStorage.getItem('sifinance_setup_complete') === 'true';
  });
  const [startDate, setStartDate] = useState<string | null>(() => {
    return localStorage.getItem('sifinance_setup_date');
  });

  useEffect(() => {
    localStorage.setItem('posProducts', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('inventory', JSON.stringify(inventory));
  }, [inventory]);

  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('employees', JSON.stringify(employees));
  }, [employees]);

  useEffect(() => {
    localStorage.setItem('suppliers', JSON.stringify(suppliers));
  }, [suppliers]);

  useEffect(() => {
    localStorage.setItem('purchaseOrders', JSON.stringify(purchaseOrders));
  }, [purchaseOrders]);

  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem('storeProfile', JSON.stringify(companyProfile));
  }, [companyProfile]);

  useEffect(() => {
    if (openingBalance) localStorage.setItem('openingBalance', JSON.stringify(openingBalance));
  }, [openingBalance]);

  useEffect(() => {
    if (taxSettings) localStorage.setItem('taxSettings', JSON.stringify(taxSettings));
  }, [taxSettings]);

  useEffect(() => {
    if (storeSettings) localStorage.setItem('storeSettingsData', JSON.stringify(storeSettings));
  }, [storeSettings]);

  const addOrder = (order: Order) => {
    setOrders(prev => [order, ...prev]);
    
    // Logic to reduce product stock
    setProducts(prev => prev.map(product => {
      const orderItem = order.items.find(oi => oi.id === product.id);
      if (orderItem) {
        return { 
          ...product, 
          stock: Math.max(0, product.stock - orderItem.qty),
          updatedAt: new Date().toISOString()
        };
      }
      return product;
    }));

    // Logic to reduce raw inventory (legacy logic preserved and improved)
    setInventory(prev => prev.map(item => {
      if (item.name.includes('Kopi Arabika') && order.items.some(oi => oi.category === 'Coffee')) {
        const coffeeItemsCount = order.items.filter(oi => oi.category === 'Coffee').reduce((sum, item) => sum + item.qty, 0);
        const newStock = Math.max(0, item.stock - (coffeeItemsCount * 0.05));
        return { 
          ...item, 
          stock: newStock,
          status: newStock <= 2 ? 'Critical' : newStock <= 5 ? 'Low Stock' : 'In Stock'
        };
      }
      return item;
    }));
  };

  const addProduct = (product: Product) => {
    setProducts(prev => [product, ...prev]);
  };

  const updateProduct = (id: string, updatedFields: Partial<Product>) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, ...updatedFields, updatedAt: new Date().toISOString() } : p));
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  const toggleProductStatus = (id: string, field: 'isActive' | 'isAvailable') => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, [field]: !p[field], updatedAt: new Date().toISOString() } : p));
  };

  const updateInventory = (id: number, stock: number) => {
    setInventory(prev => prev.map(item => {
      if (item.id === id) {
        return { 
          ...item, 
          stock,
          status: stock <= 2 ? 'Critical' : stock <= 5 ? 'Low Stock' : 'In Stock'
        };
      }
      return item;
    }));
  };

  const addInventoryItem = (item: InventoryItem) => {
    setInventory(prev => [...prev, item]);
  };

  const removeInventoryItem = (id: number) => {
    setInventory(prev => prev.filter(item => item.id !== id));
  };

  const updateEmployee = (employee: Employee) => {
    setEmployees(prev => prev.map(emp => emp.id === employee.id ? employee : emp));
  };

  const addEmployee = (employee: Employee) => {
    setEmployees(prev => [...prev, employee]);
  };

  const addPurchaseOrder = (po: PurchaseOrder) => {
    setPurchaseOrders(prev => [po, ...prev]);
  };

  const addExpense = (expense: Expense) => {
    setExpenses(prev => [expense, ...prev]);
  };

  const deleteExpense = (id: string) => {
    setExpenses(prev => prev.filter(e => e.id !== id));
  };

  const updateCompanyProfile = (profile: CompanyProfile) => {
    setCompanyProfile(profile);
  };

  const setOpeningBalance = (balance: OpeningBalance) => setOpeningBalanceState(balance);
  const setTaxSettings = (settings: TaxSettings) => setTaxSettingsState(settings);
  const setStoreSettings = (settings: StoreSettings) => setStoreSettingsState(settings);
  const setInitialInventory = (items: InventoryItem[]) => setInventory(items);
  
  const completeSetup = (date: string) => {
    localStorage.setItem('sifinance_setup_complete', 'true');
    localStorage.setItem('sifinance_setup_date', date);
    setSetupComplete(true);
    setStartDate(date);
    localStorage.removeItem('sifinance_setup_draft');
  };

  const resetSetup = () => {
    localStorage.removeItem('sifinance_setup_complete');
    localStorage.removeItem('sifinance_setup_date');
    localStorage.removeItem('openingBalance');
    localStorage.removeItem('taxSettings');
    localStorage.removeItem('storeSettingsData');
    setSetupComplete(false);
    setStartDate(null);
    setOpeningBalanceState(null);
    setTaxSettingsState(null);
    setStoreSettingsState(null);
  };

  return (
    <StoreContext.Provider value={{ 
      products, 
      inventory, 
      orders, 
      employees, 
      suppliers,
      purchaseOrders,
      expenses,
      companyProfile,
      openingBalance,
      taxSettings,
      storeSettings,
      setupComplete,
      startDate,
      addOrder, 
      updateInventory, 
      addInventoryItem, 
      removeInventoryItem,
      updateEmployee,
      addEmployee,
      addPurchaseOrder,
      addExpense,
      deleteExpense,
      updateCompanyProfile,
      addProduct,
      updateProduct,
      deleteProduct,
      toggleProductStatus,
      setOpeningBalance,
      setTaxSettings,
      setStoreSettings,
      setInitialInventory,
      completeSetup,
      resetSetup
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (context === undefined) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
