import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useLocale } from '../../context/LocaleContext';
import { 
  LayoutDashboard, 
  ShoppingCart, 
  Package, 
  Users, 
  Settings, 
  Wifi, 
  WifiOff, 
  Store, 
  UserCheck, 
  Clock, 
  CheckCircle2, 
  Layers,
  LogIn,
  LogOut,
  Sparkles,
  Globe,
  Coins,
  ChevronDown
} from 'lucide-react';

export function MainLayout({ children, activeTab = 'pos', onTabChange }) {
  const { user, isAuthenticated, openAuthModal, logout } = useAuth();
  const { lang, toggleLang, currency, setCurrency, branch, setBranch, t } = useLocale();
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [timeStr, setTimeStr] = useState('');

  // Live Clock & Network Monitor
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);

    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      clearInterval(interval);
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const navItems = [
    { id: 'dashboard', label: lang === 'bn' ? 'ড্যাশবোর্ড ও এআই' : 'Dashboard & AI', icon: LayoutDashboard },
    { id: 'pos', label: lang === 'bn' ? 'পিওএস টার্মিনাল' : 'POS Terminal', icon: ShoppingCart, badge: 'LIVE' },
    { id: 'inventory', label: lang === 'bn' ? 'ইনভেন্টরি পণ্য' : 'Inventory', icon: Package },
    { id: 'customers', label: lang === 'bn' ? 'কাস্টমার ও বাকি' : 'Customers & Due', icon: Users },
    { id: 'landing', label: lang === 'bn' ? 'FB Ad সেলস ল্যান্ডিং' : 'FB Ad Sales Landing', icon: Globe, badge: 'HOT' },
    { id: 'settings', label: lang === 'bn' ? 'সেটিংস' : 'Settings', icon: Settings },
  ];


  const branches = [
    'Dhaka Motijheel Outlet #101',
    'Chittagong GEC Branch #102',
    'Sylhet Zindabazar Outlet #103',
    'London Oxford St Enterprise #201'
  ];

  return (
    <div className="h-screen w-screen overflow-hidden flex bg-slate-950 text-slate-100 font-sans">
      {/* 1. Left Slim Sidebar */}
      <aside className="w-20 lg:w-64 bg-slate-900 border-r border-slate-800 flex flex-col justify-between flex-shrink-0 z-20">
        <div>
          {/* Logo Brand Header */}
          <div className="h-16 flex items-center px-4 lg:px-6 border-b border-slate-800 gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-amber-500 flex items-center justify-center shadow-lg shadow-blue-500/20 flex-shrink-0 ring-2 ring-blue-500/30">
              <Layers className="w-6 h-6 text-white" />
            </div>
            <div className="hidden lg:flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-lg tracking-tight text-white leading-tight">
                  Nova<span className="text-blue-500">POS</span>
                </span>
                <span className="px-1.5 py-0.5 rounded text-[9px] font-extrabold bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950">
                  AI PRO
                </span>
              </div>
              <span className="text-[10px] text-slate-400 font-medium tracking-wider uppercase">Global Enterprise SaaS</span>
            </div>
          </div>

          {/* Nav Items */}
          <nav className="p-3 space-y-1">
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => onTabChange && onTabChange(item.id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl transition-all duration-150 font-medium text-sm ${
                    isActive 
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-600/30' 
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  <span className="hidden lg:inline font-semibold">{item.label}</span>
                  {item.badge && (
                    <span className="hidden lg:inline-block ml-auto text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-400/30">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Tenant Profile & Branch Footer */}
        <div className="p-3 border-t border-slate-800 space-y-2">
          <div className="hidden lg:block relative group">
            <select
              value={branch}
              onChange={(e) => setBranch(e.target.value)}
              className="w-full appearance-none bg-slate-950 hover:bg-slate-850 text-slate-200 text-xs font-bold py-2.5 px-3 pr-8 rounded-xl border border-slate-800 focus:outline-none focus:border-blue-500 cursor-pointer"
            >
              {branches.map(b => (
                <option key={b} value={b} className="bg-slate-900 text-white">{b}</option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-slate-400 absolute right-2.5 top-3 pointer-events-none" />
          </div>

          <div className="flex items-center gap-3 p-2 rounded-xl bg-slate-800/40 border border-slate-800">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold flex-shrink-0">
              <Store className="w-4 h-4" />
            </div>
            <div className="hidden lg:flex flex-col min-w-0">
              <span className="text-[11px] font-bold text-slate-200 truncate">{branch}</span>
              <span className="text-[9px] text-emerald-400 font-medium flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> {t('proMember')}
              </span>
            </div>
          </div>
        </div>
      </aside>

      {/* 2. Main Content Right Wrapper */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        {/* Top Header Bar */}
        <header className="h-16 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 px-4 md:px-6 flex items-center justify-between flex-shrink-0 z-10 gap-3">
          {/* Branch Title & AI Badge */}
          <div className="flex items-center gap-2 md:gap-3 min-w-0">
            <h1 className="text-sm md:text-base font-bold text-white tracking-tight flex items-center gap-2 truncate">
              <Store className="w-4 h-4 md:w-5 md:h-5 text-blue-400 flex-shrink-0" />
              <span className="truncate">{branch}</span>
            </h1>
            <span className="hidden sm:flex items-center gap-1 text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-gradient-to-r from-amber-500/20 to-indigo-500/20 text-amber-300 border border-amber-500/30">
              <Sparkles className="w-3 h-3 text-amber-400" /> Gemini Pro AI Engine
            </span>
          </div>

          {/* Right Header Controls: Language, Currency, Auth & Network */}
          <div className="flex items-center gap-2 md:gap-3 flex-shrink-0">
            {/* 🌐 Language Switcher Button (Bengali / English) */}
            <button
              onClick={toggleLang}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition-all shadow-sm"
              title="Switch Language (বাংলা / English)"
            >
              <Globe className="w-3.5 h-3.5 text-blue-400" />
              <span>{t('switchLanguage')}</span>
            </button>

            {/* 💰 Currency Switcher Button (BDT / USD / EUR) */}
            <div className="relative flex items-center bg-slate-800 rounded-xl border border-slate-700 p-0.5 text-xs font-bold">
              {['BDT', 'USD', 'EUR'].map(c => (
                <button
                  key={c}
                  onClick={() => setCurrency(c)}
                  className={`px-2 py-1 rounded-lg transition-all ${
                    currency === c 
                      ? 'bg-blue-600 text-white shadow-sm font-extrabold' 
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {c === 'BDT' ? '৳ BDT' : c === 'USD' ? '$ USD' : '€ EUR'}
                </button>
              ))}
            </div>

            {/* Live Clock */}
            <div className="hidden xl:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-800/60 text-slate-300 text-xs font-mono border border-slate-700/60">
              <Clock className="w-3.5 h-3.5 text-blue-400" />
              <span>{timeStr}</span>
            </div>

            {/* Auth Profile / Cashier Badge */}
            {isAuthenticated && user ? (
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800 text-slate-200 text-xs font-medium border border-slate-700">
                <UserCheck className="w-4 h-4 text-emerald-400" />
                <span className="hidden md:inline">{t('cashier')}: <strong className="text-white">{user.name}</strong></span>
                <button onClick={logout} className="ml-1 text-slate-400 hover:text-red-400 transition-colors" title="Sign Out">
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button 
                onClick={() => openAuthModal('login')}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold transition-all shadow-md shadow-blue-600/30"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Sign In</span>
              </button>
            )}

            {/* Network Status */}
            <div className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-bold transition-all border ${
              isOnline 
                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' 
                : 'bg-amber-500/10 text-amber-400 border-amber-500/30 animate-pulse'
            }`}>
              {isOnline ? (
                <>
                  <Wifi className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="hidden lg:inline">{t('onlineStatus')}</span>
                </>
              ) : (
                <>
                  <WifiOff className="w-3.5 h-3.5 text-amber-400" />
                  <span>{t('offlineStatus')}</span>
                </>
              )}
            </div>
          </div>
        </header>

        {/* Dynamic Main Body Content */}
        <main className="flex-1 overflow-hidden p-4 lg:p-6 bg-slate-950">
          {children}
        </main>
      </div>
    </div>
  );
}

