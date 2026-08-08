import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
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
  User
} from 'lucide-react';

export function MainLayout({ children, activeTab = 'pos', onTabChange }) {
  const { user, isAuthenticated, openAuthModal, logout } = useAuth();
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
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'pos', label: 'POS Terminal', icon: ShoppingCart, badge: 'ACTIVE' },
    { id: 'inventory', label: 'Inventory', icon: Package },
    { id: 'customers', label: 'Customers', icon: Users },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="h-screen w-screen overflow-hidden flex bg-slate-950 text-slate-100 font-sans">
      {/* 1. Left Slim Sidebar */}
      <aside className="w-20 lg:w-64 bg-slate-900 border-r border-slate-800 flex flex-col justify-between flex-shrink-0 z-20">
        <div>
          {/* Logo Brand Header */}
          <div className="h-16 flex items-center px-4 lg:px-6 border-b border-slate-800 gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-blue-500/20 flex-shrink-0">
              <Layers className="w-6 h-6 text-white" />
            </div>
            <div className="hidden lg:flex flex-col">
              <span className="font-bold text-lg tracking-tight text-white leading-tight">
                Nova<span className="text-blue-500">POS</span>
              </span>
              <span className="text-[10px] text-slate-400 font-medium tracking-wider uppercase">Enterprise SaaS</span>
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
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30' 
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  <span className="hidden lg:inline font-semibold">{item.label}</span>
                  {item.badge && (
                    <span className="hidden lg:inline-block ml-auto text-[10px] px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 font-bold border border-blue-400/30">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Tenant Profile Footer */}
        <div className="p-3 border-t border-slate-800">
          <div className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-800/40 border border-slate-800">
            <div className="w-9 h-9 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold flex-shrink-0">
              <Store className="w-5 h-5" />
            </div>
            <div className="hidden lg:flex flex-col min-w-0">
              <span className="text-xs font-bold text-slate-200 truncate">Store Outlet #104</span>
              <span className="text-[10px] text-emerald-400 font-medium flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> Pro Enterprise Plan
              </span>
            </div>
          </div>
        </div>
      </aside>

      {/* 2. Main Content Right Wrapper */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        {/* Top Header Bar */}
        <header className="h-16 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 px-6 flex items-center justify-between flex-shrink-0 z-10">
          {/* Outlet Title */}
          <div className="flex items-center gap-3">
            <h1 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
              <Store className="w-5 h-5 text-blue-400" />
              <span>Downtown Flagship Outlet</span>
            </h1>
            <span className="text-xs px-2.5 py-1 rounded-full bg-slate-800 text-slate-400 border border-slate-700">
              Terminal #01
            </span>
          </div>

          {/* Right Header Status Widgets */}
          <div className="flex items-center gap-4">
            {/* Live Clock */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/60 text-slate-300 text-xs font-mono border border-slate-700/60">
              <Clock className="w-4 h-4 text-blue-400" />
              <span>{timeStr}</span>
            </div>

            {/* Auth Profile / Cashier Badge */}
            {isAuthenticated && user ? (
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200 text-xs font-medium border border-slate-700">
                <UserCheck className="w-4 h-4 text-emerald-400" />
                <span>Cashier: <strong className="text-white">{user.name}</strong></span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-300 font-bold ml-1">{user.role || 'Pro Member'}</span>
                <button onClick={logout} className="ml-2 text-slate-400 hover:text-red-400 transition-colors" title="Sign Out">
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button 
                onClick={() => openAuthModal('login')}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all shadow-md shadow-blue-600/30"
              >
                <LogIn className="w-4 h-4" />
                <span>Sign In (Pro Member)</span>
              </button>
            )}

            {/* Network Indicator */}
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold transition-all border ${
              isOnline 
                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' 
                : 'bg-amber-500/10 text-amber-400 border-amber-500/30 animate-pulse'
            }`}>
              {isOnline ? (
                <>
                  <Wifi className="w-4 h-4 text-emerald-400" />
                  <span className="hidden md:inline">ONLINE (Django Sync Ready)</span>
                </>
              ) : (
                <>
                  <WifiOff className="w-4 h-4 text-amber-400" />
                  <span>OFFLINE (IndexedDB Active)</span>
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
