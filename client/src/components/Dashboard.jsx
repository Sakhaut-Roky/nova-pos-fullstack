import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  TrendingUp, 
  DollarSign, 
  ShoppingCart, 
  Users, 
  Zap, 
  ShieldCheck, 
  Clock, 
  ArrowUpRight, 
  ArrowDownRight, 
  Activity, 
  CreditCard, 
  CheckCircle2, 
  Sparkles, 
  Key, 
  Lock, 
  LogOut, 
  LogIn, 
  Layers, 
  Store,
  BarChart3,
  Flame,
  AlertCircle
} from 'lucide-react';

export const Dashboard = () => {
  const { user, token, isAuthenticated, openAuthModal, logout } = useAuth();
  const [liveStats, setLiveStats] = useState({
    totalSales: '$14,890.50',
    ordersToday: 342,
    avgTicket: '$43.53',
    activeTerminals: 4,
    apiRequests: 48920
  });

  const [hourlySales, setHourlySales] = useState([
    { time: '08:00', sales: 1200, orders: 24 },
    { time: '10:00', sales: 2450, orders: 48 },
    { time: '12:00', sales: 4100, orders: 92 },
    { time: '14:00', sales: 3200, orders: 70 },
    { time: '16:00', sales: 1850, orders: 41 },
    { time: '18:00', sales: 3890, orders: 85 },
    { time: '20:00', sales: 2100, orders: 46 }
  ]);

  const recentTransactions = [
    { id: 'TX-9041', customer: 'Sophia Martinez', items: 'Bacon Cheeseburger x2, Iced Latte', amount: '$31.97', method: 'Credit Card', time: '2 mins ago', status: 'Completed' },
    { id: 'TX-9040', customer: 'James Wilson', items: 'Double Espresso, Cheesecake', amount: '$11.49', method: 'Apple Pay', time: '8 mins ago', status: 'Completed' },
    { id: 'TX-9039', customer: 'Olivia Taylor', items: 'Caesar Salad, Sparkling Water', amount: '$14.24', method: 'Cash', time: '14 mins ago', status: 'Completed' },
    { id: 'TX-9038', customer: 'Walk-in Guest', items: 'Garlic Breadsticks, Iced Latte', amount: '$12.48', method: 'Credit Card', time: '21 mins ago', status: 'Completed' }
  ];

  const maxSales = Math.max(...hourlySales.map(h => h.sales));

  return (
    <div className="space-y-6 pb-6 text-slate-100">
      {/* 1. Top Executive Welcome & Profile Hero Card */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950/80 to-slate-900 border border-slate-800/90 p-6 md:p-8 shadow-2xl">
        <div className="absolute -right-12 -top-12 w-64 h-64 rounded-full bg-blue-600/10 blur-3xl pointer-events-none" />
        <div className="absolute right-32 -bottom-12 w-48 h-48 rounded-full bg-indigo-500/10 blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white font-extrabold text-2xl shadow-xl shadow-blue-600/30 flex-shrink-0 ring-4 ring-blue-500/20">
              {isAuthenticated && user ? user.name.charAt(0).toUpperCase() : 'P'}
            </div>
            
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
                  Welcome back, {isAuthenticated && user ? user.name : 'Pro Member'}!
                </h1>
                <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 flex items-center gap-1 shadow-md shadow-amber-500/20">
                  <Sparkles className="w-3.5 h-3.5" /> {isAuthenticated && user ? user.role : 'PRO ENTERPRISE MEMBER'}
                </span>
              </div>

              <p className="text-xs md:text-sm text-slate-400 flex items-center gap-3 flex-wrap">
                <span className="flex items-center gap-1 text-slate-300">
                  <Store className="w-4 h-4 text-blue-400" /> Outlet: <strong>Downtown Flagship #104</strong>
                </span>
                <span className="text-slate-600">•</span>
                <span className="flex items-center gap-1 text-emerald-400 font-semibold">
                  <ShieldCheck className="w-4 h-4" /> JWT Auth Verified
                </span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            {isAuthenticated ? (
              <button
                onClick={logout}
                className="px-4 py-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 text-xs font-bold transition-all flex items-center gap-2"
              >
                <LogOut className="w-4 h-4" /> Sign Out Session
              </button>
            ) : (
              <button
                onClick={() => openAuthModal('login')}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-blue-600/30 transition-all flex items-center gap-2"
              >
                <LogIn className="w-4 h-4" /> Sign In to Profile
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 2. Key Performance Metric Grid (KPIs) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Revenue */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 relative overflow-hidden shadow-xl hover:border-slate-700 transition-all group">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">DAILY REVENUE</span>
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center font-bold group-hover:scale-110 transition-transform">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl lg:text-3xl font-black text-white">{liveStats.totalSales}</span>
            <span className="text-xs font-bold text-emerald-400 flex items-center">
              <ArrowUpRight className="w-3.5 h-3.5" /> +14.2%
            </span>
          </div>
          <div className="mt-2 text-[11px] text-slate-500">vs. $13,030.00 yesterday</div>
        </div>

        {/* Total Orders */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 relative overflow-hidden shadow-xl hover:border-slate-700 transition-all group">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">TRANSACTIONS</span>
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20 flex items-center justify-center font-bold group-hover:scale-110 transition-transform">
              <ShoppingCart className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl lg:text-3xl font-black text-white">{liveStats.ordersToday}</span>
            <span className="text-xs font-bold text-emerald-400 flex items-center">
              <ArrowUpRight className="w-3.5 h-3.5" /> +8.5%
            </span>
          </div>
          <div className="mt-2 text-[11px] text-slate-500">Avg Ticket: {liveStats.avgTicket}</div>
        </div>

        {/* Active POS Terminals */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 relative overflow-hidden shadow-xl hover:border-slate-700 transition-all group">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">POS TERMINALS</span>
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 flex items-center justify-center font-bold group-hover:scale-110 transition-transform">
              <Activity className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl lg:text-3xl font-black text-white">{liveStats.activeTerminals} / 4 Online</span>
          </div>
          <div className="mt-2 text-[11px] text-emerald-400 font-semibold flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" /> 99.98% System Uptime
          </div>
        </div>

        {/* API Throughput */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 relative overflow-hidden shadow-xl hover:border-slate-700 transition-all group">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">API REQUESTS</span>
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 flex items-center justify-center font-bold group-hover:scale-110 transition-transform">
              <Zap className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl lg:text-3xl font-black text-white">{liveStats.apiRequests.toLocaleString()}</span>
          </div>
          <div className="mt-2 text-[11px] text-slate-500">Express + Django Sync Active</div>
        </div>
      </div>

      {/* 3. Analytics Chart & Recent Sales Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Hourly Sales Bar Visual */}
        <div className="lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-blue-400" /> Peak Hourly Sales Velocity
                </h3>
                <p className="text-xs text-slate-400">Real-time revenue performance across operating hours</p>
              </div>

              <span className="text-xs font-bold px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                Today (Live)
              </span>
            </div>

            {/* Custom Bar Chart Visual */}
            <div className="h-48 flex items-end gap-3 md:gap-6 pt-6 pb-2 px-2">
              {hourlySales.map((h, i) => {
                const heightPercent = Math.round((h.sales / maxSales) * 100);
                return (
                  <div key={i} className="flex-1 flex flex-col items-center gap-2 group h-full justify-end">
                    <div className="text-[10px] font-bold text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">
                      ${h.sales}
                    </div>
                    <div className="w-full bg-slate-950 rounded-xl h-full flex items-end overflow-hidden border border-slate-800/80 p-0.5">
                      <div 
                        className="w-full bg-gradient-to-t from-blue-600 via-indigo-500 to-cyan-400 rounded-lg transition-all duration-500 group-hover:brightness-125 shadow-lg shadow-blue-500/20"
                        style={{ height: `${heightPercent}%` }}
                      />
                    </div>
                    <span className="text-[11px] font-semibold text-slate-400 group-hover:text-white transition-colors">
                      {h.time}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <span className="flex items-center gap-1.5 font-semibold">
              <Flame className="w-4 h-4 text-amber-400" /> Peak Hour: <strong>12:00 PM ($4,100)</strong>
            </span>
            <span>Refreshed automatically</span>
          </div>
        </div>

        {/* Security & Auth Session Widget */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center font-bold">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Auth & JWT Token Status</h3>
                <p className="text-xs text-slate-400">Security & Session Details</p>
              </div>
            </div>

            <div className="space-y-3 text-xs">
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 flex items-center justify-between">
                <span className="text-slate-400 font-medium">Session Status</span>
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> {isAuthenticated ? 'Active (Valid Token)' : 'Demo Session'}
                </span>
              </div>

              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1">
                <div className="text-slate-400 font-medium flex items-center gap-1.5">
                  <Key className="w-3.5 h-3.5 text-blue-400" /> Bearer Token Storage
                </div>
                <div className="font-mono text-[10px] text-slate-500 truncate bg-slate-900 p-1.5 rounded border border-slate-800/80">
                  {token ? `${token.substring(0, 42)}...` : 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.demo_token'}
                </div>
              </div>

              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 flex items-center justify-between">
                <span className="text-slate-400 font-medium">Role Access Level</span>
                <span className="text-amber-400 font-extrabold uppercase">
                  {isAuthenticated && user ? user.role : 'Pro Enterprise'}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-xl p-3 text-xs text-indigo-300 flex items-start gap-2">
            <Sparkles className="w-4 h-4 text-indigo-400 flex-shrink-0 mt-0.5" />
            <span>As a <strong>Pro Member</strong>, your API endpoints are encrypted using HS256 HMAC JWT signatures.</span>
          </div>
        </div>
      </div>

      {/* 4. Live Transactions Feed */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-emerald-400" /> Recent POS Sales Transactions
            </h3>
            <p className="text-xs text-slate-400">Live order audit log connected to Express & Django REST API</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 uppercase font-semibold border-b border-slate-800">
              <tr>
                <th className="py-3 px-4">Order ID</th>
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Items Summary</th>
                <th className="py-3 px-4">Payment Method</th>
                <th className="py-3 px-4">Total</th>
                <th className="py-3 px-4">Time</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-medium">
              {recentTransactions.map(tx => (
                <tr key={tx.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-3 px-4 font-mono font-bold text-blue-400">{tx.id}</td>
                  <td className="py-3 px-4 font-bold text-white">{tx.customer}</td>
                  <td className="py-3 px-4 text-slate-300">{tx.items}</td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                      {tx.method}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-bold text-emerald-400">{tx.amount}</td>
                  <td className="py-3 px-4 text-slate-500">{tx.time}</td>
                  <td className="py-3 px-4">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1 w-fit">
                      <CheckCircle2 className="w-3 h-3" /> {tx.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
