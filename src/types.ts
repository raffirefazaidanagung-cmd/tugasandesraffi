export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  costPrice: number;
  description?: string;
  stock: number;
  minStock: number;
  unit: string;
  image?: string;
  isActive: boolean;
  isAvailable: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface InventoryItem {
  id: string | number;
  name: string;
  stock: number;
  unit: string;
  category: string;
  status: 'In Stock' | 'Low Stock' | 'Critical';
  price: number;
}

export interface OrderItem extends Product {
  qty: number;
}

export interface Order {
  id: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  total: number;
  timestamp: string;
  paymentMethod: 'Cash' | 'E-Wallet' | string;
}

export interface Employee {
  id: number;
  name: string;
  role: string;
  status: 'Active' | 'On Leave' | 'Inactive';
  shift: string;
  image?: string;
}

export interface Supplier {
  id: number;
  name: string;
  category: string;
  rating: number;
  debt: number;
  status: 'Lancar' | 'Tertunggak';
}

export interface PurchaseOrder {
  id: string;
  supplierId: number;
  items: { name: string; qty: number; price: number }[];
  total: number;
  status: 'Draft' | 'Diterima' | 'Dikirim';
  timestamp: string;
}

export interface CompanyProfile {
  name: string;
  type: string;
  nib: string;
  npwp: string;
  address: string;
  city: string;
  province: string;
  postalCode: string;
  phone: string;
  email: string;
  ownerName: string;
  ownerRole: string;
  ownerPhone: string;
  ownerEmail: string;
  ownerPhoto: string;
  currency: string;
  numberFormat: string;
  defaultTaxPct: number;
  pphFinalPct: number;
  logo: string;
  receiptFooter: string;
  operationalHours: {
    [key: string]: { open: string; close: string; isClosed: boolean };
  };
}

export interface OpeningBalance {
  currentAssets: {
    cashOnHand: number;
    bankBalances: { name: string; amount: number }[];
    accountsReceivable: number;
  };
  fixedAssets: {
    equipmentValue: number;
    vehicleValue: number;
    propertyValue: number;
  };
  liabilities: {
    supplierDebt: number;
    bankLoan: number;
    otherDebt: number;
  };
  equity: {
    ownerEquity: number;
    retainedEarnings: number;
  };
}

export interface TaxSettings {
  isPKP: boolean;
  ppnRate: number;
  pphFinalRate: number;
  previousOmzet: number;
}

export interface StoreSettings {
  paymentMethods: string[];
  isTaxInclusive: boolean;
  reportPeriod: 'Mingguan' | 'Bulanan';
  startDay: 'Senin' | 'Minggu';
}

export interface Expense {
  id: string;
  date: string;
  description: string;
  category: string;
  amount: number;
}

export interface AccountInfo {
  email: string;
  password?: string;
  confirmPassword?: string;
}
