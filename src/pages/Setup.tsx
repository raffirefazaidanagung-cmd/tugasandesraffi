import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, Save, LayoutDashboard } from 'lucide-react';

import { useStore } from '../context/StoreContext';
import { SetupProgress } from '../components/setup/SetupProgress';
import { Step1Welcome } from '../components/setup/Step1Welcome';
import { Step2CreateAccount } from '../components/setup/Step2CreateAccount';
import { Step2CompanyProfile } from '../components/setup/Step2CompanyProfile';
import { Step3OpeningBalance } from '../components/setup/Step3OpeningBalance';
import { Step4InitialStock } from '../components/setup/Step4InitialStock';
import { Step5TaxSettings } from '../components/setup/Step5TaxSettings';
import { Step6Confirmation } from '../components/setup/Step6Confirmation';

import { CompanyProfile, OpeningBalance, InventoryItem, TaxSettings, StoreSettings, AccountInfo } from '../types';

const INITIAL_ACCOUNT: AccountInfo = {
  email: '',
  password: '',
  confirmPassword: ''
};

const INITIAL_PROFILE: CompanyProfile = {
  name: '',
  type: 'Retail',
  nib: '',
  npwp: '',
  address: '',
  city: '',
  province: '',
  postalCode: '',
  phone: '',
  email: '',
  ownerName: '',
  ownerRole: 'Pemilik',
  ownerPhone: '',
  ownerEmail: '',
  ownerPhoto: '',
  currency: 'IDR',
  numberFormat: 'en-US',
  defaultTaxPct: 11,
  pphFinalPct: 0.5,
  logo: '',
  receiptFooter: 'Terima Kasih!',
  operationalHours: {}
};

const INITIAL_BALANCE: OpeningBalance = {
  currentAssets: { cashOnHand: 0, bankBalances: [], accountsReceivable: 0 },
  fixedAssets: { equipmentValue: 0, vehicleValue: 0, propertyValue: 0 },
  liabilities: { supplierDebt: 0, bankLoan: 0, otherDebt: 0 },
  equity: { ownerEquity: 0, retainedEarnings: 0 }
};

const INITIAL_TAX: TaxSettings = {
  isPKP: false,
  ppnRate: 11,
  pphFinalRate: 0.5,
  previousOmzet: 0
};

const INITIAL_STORE: StoreSettings = {
  paymentMethods: ['Tunai', 'Transfer Bank'],
  isTaxInclusive: false,
  reportPeriod: 'Bulanan',
  startDay: 'Senin'
};

export default function Setup() {
  const navigate = useNavigate();
  const { 
    updateCompanyProfile, 
    setOpeningBalance, 
    setInitialInventory,
    setTaxSettings,
    setStoreSettings,
    completeSetup,
    setupComplete
  } = useStore();

  const [currentStep, setCurrentStep] = useState(1);
  const [account, setAccount] = useState<AccountInfo>(INITIAL_ACCOUNT);
  const [profile, setProfile] = useState<CompanyProfile>(INITIAL_PROFILE);
  const [balance, setBalance] = useState<OpeningBalance>(INITIAL_BALANCE);
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [tax, setTax] = useState<TaxSettings>(INITIAL_TAX);
  const [storeConfig, setStoreConfig] = useState<StoreSettings>(INITIAL_STORE);
  const [draftLoaded, setDraftLoaded] = useState(false);

  // Load Draft
  useEffect(() => {
    const draft = localStorage.getItem('sifinance_setup_draft');
    if (draft && !draftLoaded) {
      if (confirm('Lanjutkan setup yang belum selesai?')) {
        const parsed = JSON.parse(draft);
        if (parsed.account) setAccount(parsed.account);
        if (parsed.profile) setProfile(parsed.profile);
        if (parsed.balance) setBalance(parsed.balance);
        if (parsed.inventory) setInventory(parsed.inventory);
        if (parsed.tax) setTax(parsed.tax);
        if (parsed.storeConfig) setStoreConfig(parsed.storeConfig);
        if (parsed.currentStep) setCurrentStep(parsed.currentStep);
      } else {
        localStorage.removeItem('sifinance_setup_draft');
      }
      setDraftLoaded(true);
    }
  }, [draftLoaded]);

  // Save Draft
  useEffect(() => {
    if (currentStep > 1) {
      localStorage.setItem('sifinance_setup_draft', JSON.stringify({
        currentStep, account, profile, balance, inventory, tax, storeConfig
      }));
    }
  }, [currentStep, account, profile, balance, inventory, tax, storeConfig]);

  const handleNext = () => {
    if (currentStep === 2) {
      if (!account.email || !account.password || !account.confirmPassword) {
        alert('Mohon lengkapi data akun');
        return;
      }
      if (account.password.length < 6) {
        alert('Password minimal 6 karakter');
        return;
      }
      if (account.password !== account.confirmPassword) {
        alert('Password tidak cocok');
        return;
      }
    }
    if (currentStep === 3) {
      if (!profile.name || !profile.type || !profile.address || !profile.phone) {
        alert('Mohon lengkapi field wajib (*)');
        return;
      }
    }
    if (currentStep < 7) setCurrentStep(c => c + 1);
  };

  const handlePrev = () => {
    if (currentStep > 1) setCurrentStep(c => c - 1);
  };

  const handleSkip = () => {
    if (currentStep < 7) setCurrentStep(c => c + 1);
  };

  const handleFinish = () => {
    // Save to context & localStorage
    updateCompanyProfile(profile);
    setOpeningBalance(balance);
    setTaxSettings(tax);
    setStoreSettings(storeConfig);
    setInitialInventory(inventory);
    
    const today = new Date().toISOString();
    completeSetup(today);
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      {/* Back to Login */}
      <button 
        onClick={() => {
          localStorage.removeItem('isAuthenticated');
          navigate('/login');
        }}
        className="fixed top-6 left-6 flex items-center gap-2 text-slate-500 font-bold hover:text-brand-600 transition-colors bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm hover:shadow-md"
      >
        <ArrowLeft size={18} />
        Kembali ke Login
      </button>

      {/* Dev mode skip */}
      <button 
        onClick={() => {
           completeSetup(new Date().toISOString());
           navigate('/');
        }}
        className="fixed bottom-4 right-4 text-[10px] text-slate-400 font-bold uppercase tracking-widest hover:text-brand-600 transition-colors"
      >
        Skip Setup (Dev Mode)
      </button>

      <div className="w-full max-w-4xl bg-white rounded-[2.5rem] shadow-2xl p-8 md:p-12 border border-slate-200">
        {currentStep > 1 && <SetupProgress currentStep={currentStep} totalSteps={7} />}

        <div className="min-h-[400px]">
          <AnimatePresence mode="wait">
            {currentStep === 1 && <Step1Welcome key="s1" onNext={handleNext} />}
            {currentStep === 2 && <Step2CreateAccount key="s1_5" data={account} onChange={a => setAccount({...account, ...a})} />}
            {currentStep === 3 && <Step2CompanyProfile key="s2" data={profile} onChange={p => setProfile({...profile, ...p})} />}
            {currentStep === 4 && <Step3OpeningBalance key="s3" data={balance} onChange={setBalance} />}
            {currentStep === 5 && <Step4InitialStock key="s4" data={inventory} onChange={setInventory} />}
            {currentStep === 6 && <Step5TaxSettings key="s5" taxData={tax} storeData={storeConfig} onTaxChange={t => setTax({...tax, ...t})} onStoreChange={s => setStoreConfig({...storeConfig, ...s})} />}
            {currentStep === 7 && <Step6Confirmation key="s6" companyProfile={profile} openingBalance={balance} inventory={inventory} taxSettings={tax} storeSettings={storeConfig} onEditStep={setCurrentStep} onFinish={handleFinish} />}
          </AnimatePresence>
        </div>

        {currentStep > 1 && currentStep < 7 && (
          <div className="flex flex-col sm:flex-row items-center justify-between mt-12 pt-6 border-t border-slate-100 gap-4">
            <button 
              onClick={handlePrev}
              className="px-6 py-3 rounded-xl font-bold text-slate-500 hover:bg-slate-50 transition-colors flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              <ArrowLeft size={18} />
              Kembali
            </button>
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
              {[4, 5].includes(currentStep) && (
                <button 
                  onClick={handleSkip}
                  className="px-6 py-3 rounded-xl font-bold text-slate-400 hover:text-slate-600 transition-colors w-full sm:w-auto"
                >
                  Lewati Step Ini
                </button>
              )}
              <button 
                onClick={handleNext}
                className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-slate-800 transition-all flex items-center gap-2 shadow-lg shadow-slate-900/20 w-full sm:w-auto justify-center"
              >
                Lanjut
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
