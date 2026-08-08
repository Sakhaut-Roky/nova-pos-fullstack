import React, { createContext, useContext, useState, useEffect } from 'react';

const LocaleContext = createContext();

// Language dictionary for BD Local (Mudi Dokan/Supermarket) + International Enterprise
const translations = {
  en: {
    dashboardTitle: "Executive Analytics & AI Insights",
    welcome: "Welcome back",
    proMember: "PRO ENTERPRISE MEMBER",
    storeOutlet: "Store Outlet",
    dailyRevenue: "DAILY REVENUE",
    transactions: "TRANSACTIONS",
    posTerminals: "POS TERMINALS",
    aiHealthIndex: "AI STOCK HEALTH METER",
    mfsBreakdown: "PAYMENT METHOD BREAKDOWN",
    bkash: "bKash MFS",
    nagad: "Nagad MFS",
    cash: "Cash (নগদ)",
    card: "Credit/Debit Card",
    dueLedger: "DUE LEDGER (বাকির খাতা)",
    totalDueBalance: "Total Outstanding Due",
    activeCustomersDue: "Active Accounts with Due",
    aiAssistantTitle: "Gemini AI Smart Retail Advisor",
    aiAssistantSubtitle: "Real-time AI restock forecast & dynamic bundling recommendations",
    askAiPlaceholder: "Ask Gemini AI (e.g. 'Predict Miniket Rice stockout date' or 'Suggest bundle for Soyabean Oil')...",
    hourlySales: "Peak Sales Velocity",
    recentTransactions: "Recent Sales Transactions",
    orderId: "Order ID",
    customer: "Customer",
    itemsSummary: "Items Summary",
    paymentMethod: "Payment Method",
    total: "Total",
    time: "Time",
    status: "Status",
    completed: "Completed",
    restockAlert: "Restock Warning",
    aiRecommendation: "AI Strategy Recommendation",
    switchLanguage: "বাংলা",
    switchCurrency: "Currency",
    cashier: "Cashier",
    onlineStatus: "ONLINE (Django + Express Sync)",
    offlineStatus: "OFFLINE (IndexedDB Active)",
    terminal: "Terminal"
  },
  bn: {
    dashboardTitle: "ড্যাশবোর্ড ও এআই অ্যানালিটিক্স",
    welcome: "স্বাগতম",
    proMember: "প্রো এন্টারপ্রাইজ মেম্বার",
    storeOutlet: "আউটলেট",
    dailyRevenue: "দৈনিক মোট বিক্রি",
    transactions: "মোট লেনদেন",
    posTerminals: "পিওএস টার্মিনাল",
    aiHealthIndex: "এআই স্টক হেলথ মিটার",
    mfsBreakdown: "পেমেন্ট মাধ্যম অনুপাত",
    bkash: "বিকাশ (bKash)",
    nagad: "নগদ (Nagad)",
    cash: "ক্যাশ নগদ টাকা",
    card: "কার্ড পেমেন্ট",
    dueLedger: "বাকির খাতা (Due Ledger)",
    totalDueBalance: "মোট কাস্টমার বাকি",
    activeCustomersDue: "বাকি থাকা কাস্টমার সংখ্যা",
    aiAssistantTitle: "জেমিয়াই এআই স্মার্ট রিটেইল এডভাইজর",
    aiAssistantSubtitle: "স্বয়ংক্রিয় স্টক পূর্বাভাস ও প্রফিট বৃদ্ধির এআই পরামর্শ",
    askAiPlaceholder: "জেমিয়াই এআই-কে জিজ্ঞেস করুন (যেমন: 'মিনিকেট চালের স্টক কবে শেষ হবে?' বা 'বিকাশ অফার কী দেয়া যায়?')...",
    hourlySales: "ঘণ্টাভিত্তিক সর্বোচ্চ বিক্রির গ্রাফ",
    recentTransactions: "সাম্প্রতিক বিক্রয় রশিদসমূহ",
    orderId: "অর্ডার আইডি",
    customer: "গ্রাহক / কাস্টমার",
    itemsSummary: "পণ্য তালিকা",
    paymentMethod: "পেমেন্ট মাধ্যম",
    total: "মোট টাকা",
    time: "সময়",
    status: "অবস্থা",
    completed: "সম্পন্ন হয়েছে",
    restockAlert: "স্টোক পুনঃমজুদ সতর্কতা",
    aiRecommendation: "এআই পরামর্শ ও কৌশল",
    switchLanguage: "English",
    switchCurrency: "মুদ্রা",
    cashier: "ক্যাশিয়ার",
    onlineStatus: "অনলাইন (ডিজ্যাঙ্গো + এক্সপ্রেস সিঙ্ক)",
    offlineStatus: "অফলাইন (ইনডেক্সড-ডিবি সচল)",
    terminal: "টার্মিনাল"
  }
};

export const LocaleProvider = ({ children }) => {
  const [lang, setLang] = useState(localStorage.getItem('np_lang') || 'bn'); // default Bengali for BD market
  const [currency, setCurrency] = useState(localStorage.getItem('np_currency') || 'BDT'); // default BDT
  const [branch, setBranch] = useState(localStorage.getItem('np_branch') || 'Dhaka Motijheel Outlet #101');

  useEffect(() => {
    localStorage.setItem('np_lang', lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('np_currency', currency);
  }, [currency]);

  useEffect(() => {
    localStorage.setItem('np_branch', branch);
  }, [branch]);

  const toggleLang = () => {
    setLang(prev => prev === 'en' ? 'bn' : 'en');
  };

  const t = (key) => {
    return translations[lang]?.[key] || translations['en']?.[key] || key;
  };

  // Convert and format price according to selected currency & language
  const formatPrice = (amountInUsd) => {
    const numericUsd = typeof amountInUsd === 'number' ? amountInUsd : parseFloat(String(amountInUsd).replace(/[^0-9.-]+/g,"")) || 0;
    
    if (currency === 'BDT') {
      const bdtAmount = numericUsd * 120; // 1 USD = 120 BDT
      if (lang === 'bn') {
        return `৳${bdtAmount.toLocaleString('bn-BD', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
      }
      return `৳${bdtAmount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    }

    if (currency === 'EUR') {
      const eurAmount = numericUsd * 0.92;
      return `€${eurAmount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    }

    // Default USD
    return `$${numericUsd.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  return (
    <LocaleContext.Provider value={{
      lang,
      setLang,
      toggleLang,
      currency,
      setCurrency,
      branch,
      setBranch,
      t,
      formatPrice
    }}>
      {children}
    </LocaleContext.Provider>
  );
};

export const useLocale = () => {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error('useLocale must be used within a LocaleProvider');
  }
  return context;
};
