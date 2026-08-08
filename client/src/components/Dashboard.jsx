import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLocale } from '../context/LocaleContext';
import { generateAiInsights } from '../services/aiService';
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
  AlertCircle,
  Smartphone,
  Wallet,
  BrainCircuit,
  Search,
  Bot,
  RefreshCw,
  Printer,
  Barcode,
  Sliders,
  Award,
  Plus,
  FileText,
  SlidersHorizontal
} from 'lucide-react';

export const Dashboard = () => {
  const { user, token, isAuthenticated, openAuthModal, logout } = useAuth();
  const { lang, t, formatPrice, branch } = useLocale();

  // AI Assistant State
  const [aiQuery, setAiQuery] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [discountMultiplier, setDiscountMultiplier] = useState(10); // for simulation slider
  const [aiResult, setAiResult] = useState({
    type: 'INVENTORY_FORECAST',
    title: lang === 'bn' ? '🤖 জেমিয়াই এআই স্টক পূর্বাভাসের সামারি' : '🤖 Gemini AI Stock Velocity Forecast',
    summary: lang === 'bn' ? 'গত ৭ দিনের বিক্রির গতির ওপর ভিত্তি করে আগামী ৩ দিনের মধ্যে ২টি পণ্যের স্টক শেষ হওয়ার ঝুঁকি রয়েছে:' : 'Based on last 7 days sales velocity, 2 high-demand items are at risk of stockout:',
    recommendations: [
      { item: lang === 'bn' ? 'মিনিকেট প্রিমিয়াম চাল ২৫ কেজি' : 'Miniket Premium Rice 25kg', stockLeft: lang === 'bn' ? '১৪ বস্তা' : '14 Bags', daysRemaining: lang === 'bn' ? '৩.২ দিন' : '3.2 Days', action: lang === 'bn' ? 'জরুরি ৫০ বস্তার অর্ডার নিশ্চিত করুন' : 'Reorder 50 Bags immediately' },
      { item: lang === 'bn' ? 'তীর সয়াবিন তেল ৫ লিটার' : 'Teer Fortified Soyabean Oil 5L', stockLeft: lang === 'bn' ? '৮ বোতল' : '8 Bottles', daysRemaining: lang === 'bn' ? '১.৮ দিন' : '1.8 Days', action: lang === 'bn' ? 'ক্রিটিক্যাল স্টক! অটো-পিও তৈরি করুন' : 'Stock level critical! Auto-generate PO' }
    ],
    confidenceScore: '98.4%',
    impact: lang === 'bn' ? 'সাপ্তাহিক প্রায় ৳৩৫,০০০ টাকার রাজস্ব ক্ষতি রোধ করবে।' : 'Prevents estimated $300 revenue loss this weekend.'
  });

  const [liveStats] = useState({
    totalSalesUsd: 14890.50,
    ordersToday: 342,
    avgTicketUsd: 43.53,
    activeTerminals: 4,
    apiRequests: 48920,
    dueBalanceUsd: 1240.00,
    dueAccountsCount: 14
  });

  const [hourlySales] = useState([
    { time: '08:00', salesUsd: 1200 },
    { time: '10:00', salesUsd: 2450 },
    { time: '12:00', salesUsd: 4100 },
    { time: '14:00', salesUsd: 3200 },
    { time: '16:00', salesUsd: 1850 },
    { time: '18:00', salesUsd: 3890 },
    { time: '20:00', salesUsd: 2100 }
  ]);

  const topSellingProducts = [
    { name: lang === 'bn' ? 'মিনিকেট চাল ২৫ কেজি' : 'Miniket Rice 25kg', volume: '142 Bags', revenueUsd: 2189.60, growth: '+18%' },
    { name: lang === 'bn' ? 'তীর সয়াবিন তেল ৫L' : 'Teer Soyabean Oil 5L', volume: '98 Bottles', revenueUsd: 727.16, growth: '+12%' },
    { name: lang === 'bn' ? 'ফ্রেশ আটা ২ কেজি' : 'Fresh Atta 2kg', volume: '210 Packs', revenueUsd: 210.00, growth: '+25%' },
    { name: lang === 'bn' ? 'ক্লাসিক বার্গার' : 'Classic Cheeseburger', volume: '84 Orders', revenueUsd: 1091.16, growth: '+9%' }
  ];

  const recentTransactions = [
    { id: 'TX-9041', customer: lang === 'bn' ? 'রফিকুল ইসলাম' : 'Sophia Martinez', items: 'Miniket Rice 25kg, Soyabean Oil 5L', amountUsd: 38.50, method: 'bKash MFS (বিকাশ)', time: '2 mins ago', status: 'Completed' },
    { id: 'TX-9040', customer: lang === 'bn' ? 'আল-মদীনা ট্রেডার্স' : 'James Wilson', items: 'Fresh Flour 2kg, Sugar 5kg', amountUsd: 18.20, method: 'Cash (নগদ)', time: '8 mins ago', status: 'Completed' },
    { id: 'TX-9039', customer: lang === 'bn' ? 'আব্দুল্লাহ করিম' : 'Olivia Taylor', items: 'Teer Oil 5L, Spices Pack', amountUsd: 14.24, method: 'Nagad MFS (নগদ)', time: '14 mins ago', status: 'Completed' },
    { id: 'TX-9038', customer: lang === 'bn' ? 'ওয়াক-ইন কাস্টমার' : 'Walk-in Guest', items: 'Iced Latte, Pastry', amountUsd: 12.48, method: 'Credit Card (কার্ড)', time: '21 mins ago', status: 'Completed' }
  ];

  const maxSales = Math.max(...hourlySales.map(h => h.salesUsd));

  const handleRunAiQuery = async (queryText) => {
    const q = queryText || aiQuery;
    if (!q.trim()) return;
    setAiLoading(true);
    try {
      const res = await generateAiInsights(q);
      setAiResult(res);
    } catch (err) {
      console.error('AI Insight Error', err);
    } finally {
      setAiLoading(false);
    }
  };

  const samplePrompts = [
    lang === 'bn' ? 'মিনিকেট চালের স্টক কবে শেষ হবে?' : 'Predict Rice stockout date',
    lang === 'bn' ? 'সয়াবিন তেলের জন্য সেরা বান্ডিল অফার' : 'Suggest Soyabean Oil bundle',
    lang === 'bn' ? 'কাস্টমার বাকির খাতার অবস্থা জানাও' : 'Analyze Customer Due Ledger'
  ];

  // Calculated revenue prediction based on discount slider
  const simulatedMonthlyUsd = 14890.50 * 30 * (1 + (discountMultiplier * 0.015));

  return (
    <div className="space-y-6 pb-6 text-slate-100">
      {/* 1. Top Executive Welcome & Hero Card */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950/90 to-slate-900 border border-slate-800 p-6 md:p-8 shadow-2xl">
        <div className="absolute -right-12 -top-12 w-64 h-64 rounded-full bg-blue-600/10 blur-3xl pointer-events-none" />
        <div className="absolute right-32 -bottom-12 w-48 h-48 rounded-full bg-indigo-500/10 blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-amber-500 flex items-center justify-center text-white font-extrabold text-2xl shadow-xl shadow-blue-600/30 flex-shrink-0 ring-4 ring-blue-500/20">
              {isAuthenticated && user ? user.name.charAt(0).toUpperCase() : 'N'}
            </div>
            
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
                  {t('welcome')}, {isAuthenticated && user ? user.name : (lang === 'bn' ? 'প্রো সদস্য' : 'Pro Member')}!
                </h1>
                <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 flex items-center gap-1 shadow-md shadow-amber-500/20">
                  <Sparkles className="w-3.5 h-3.5" /> {t('proMember')}
                </span>
              </div>

              <p className="text-xs md:text-sm text-slate-400 flex items-center gap-3 flex-wrap">
                <span className="flex items-center gap-1 text-slate-300">
                  <Store className="w-4 h-4 text-blue-400" /> {t('storeOutlet')}: <strong>{branch}</strong>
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
                <LogOut className="w-4 h-4" /> {lang === 'bn' ? 'সাইন আউট' : 'Sign Out'}
              </button>
            ) : (
              <button
                onClick={() => openAuthModal('login')}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-blue-600/30 transition-all flex items-center gap-2"
              >
                <LogIn className="w-4 h-4" /> {lang === 'bn' ? 'সাইন ইন করুন' : 'Sign In'}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 2. Hardware Devices & System Pulse Indicator */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center font-bold">
            <Printer className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[10px] text-slate-400 font-bold uppercase">POS Printer</div>
            <div className="text-xs font-extrabold text-emerald-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> 80mm Connected
            </div>
          </div>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20 flex items-center justify-center font-bold">
            <Barcode className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[10px] text-slate-400 font-bold uppercase">Scanner</div>
            <div className="text-xs font-extrabold text-blue-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" /> USB / 2D Ready
            </div>
          </div>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-pink-500/10 text-pink-400 border border-pink-500/20 flex items-center justify-center font-bold">
            <Smartphone className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[10px] text-slate-400 font-bold uppercase">MFS Gateway</div>
            <div className="text-xs font-extrabold text-pink-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-pulse" /> bKash & Nagad
            </div>
          </div>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center justify-center font-bold">
            <Zap className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[10px] text-slate-400 font-bold uppercase">Offline DB</div>
            <div className="text-xs font-extrabold text-amber-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" /> Dexie IndexedDB
            </div>
          </div>
        </div>
      </div>

      {/* 3. Gemini AI Smart Retail Advisor Widget */}
      <div className="relative overflow-hidden bg-gradient-to-r from-indigo-950/80 via-slate-900 to-indigo-950/80 border border-indigo-500/30 rounded-3xl p-6 shadow-2xl">
        <div className="flex items-center justify-between gap-4 mb-4 flex-wrap">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-amber-500/20">
              <BrainCircuit className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-black text-white tracking-tight flex items-center gap-2">
                <span>{t('aiAssistantTitle')}</span>
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  Gemini Pro 1.5 Active
                </span>
              </h2>
              <p className="text-xs text-slate-400">{t('aiAssistantSubtitle')}</p>
            </div>
          </div>

          {/* Prompt Suggestion Chips */}
          <div className="flex items-center gap-2 flex-wrap">
            {samplePrompts.map((p, idx) => (
              <button
                key={idx}
                onClick={() => { setAiQuery(p); handleRunAiQuery(p); }}
                className="text-[11px] font-bold px-3 py-1.5 rounded-xl bg-slate-800/80 hover:bg-indigo-600 text-indigo-300 hover:text-white border border-slate-700 transition-all flex items-center gap-1.5"
              >
                <Sparkles className="w-3 h-3 text-amber-400" />
                <span>{p}</span>
              </button>
            ))}
          </div>
        </div>

        {/* AI Query Input Bar */}
        <div className="relative mb-5">
          <input
            type="text"
            value={aiQuery}
            onChange={(e) => setAiQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleRunAiQuery()}
            placeholder={t('askAiPlaceholder')}
            className="w-full bg-slate-950/90 border border-indigo-500/30 focus:border-indigo-400 rounded-2xl py-3.5 pl-4 pr-32 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all shadow-inner"
          />
          <button
            onClick={() => handleRunAiQuery()}
            disabled={aiLoading}
            className="absolute right-2 top-2 bottom-2 px-5 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-bold text-xs shadow-md shadow-indigo-600/30 transition-all flex items-center gap-2"
          >
            {aiLoading ? (
              <RefreshCw className="w-4 h-4 animate-spin text-white" />
            ) : (
              <>
                <Bot className="w-4 h-4" />
                <span>{lang === 'bn' ? 'এআই বিশ্লেষণ' : 'Analyze AI'}</span>
              </>
            )}
          </button>
        </div>

        {/* Dynamic AI Result Card */}
        {aiResult && (
          <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold text-amber-300 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" /> {aiResult.title}
              </h3>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-bold">
                Accuracy: {aiResult.confidenceScore}
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">{aiResult.summary}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {aiResult.recommendations.map((rec, i) => (
                <div key={i} className="bg-slate-900/90 p-3.5 rounded-xl border border-slate-800 space-y-1">
                  <div className="flex items-center justify-between text-xs font-bold text-white">
                    <span>{rec.item || rec.bundle || rec.customer}</span>
                    {rec.daysRemaining && (
                      <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 font-bold border border-amber-500/20">
                        {rec.daysRemaining}
                      </span>
                    )}
                    {rec.discount && (
                      <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-bold border border-emerald-500/20">
                        {rec.discount}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-400">{rec.action || rec.expectedLift || rec.recommendation}</p>
                </div>
              ))}
            </div>

            <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
              <span className="flex items-center gap-1.5 font-semibold text-emerald-400">
                <CheckCircle2 className="w-3.5 h-3.5" /> Estimated Financial Impact: {aiResult.impact}
              </span>
              <span className="text-slate-500">Real-time Gemini Model v1.5</span>
            </div>
          </div>
        )}
      </div>

      {/* 4. AI Sales Simulator & Revenue Forecast Slider */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20 flex items-center justify-center font-bold">
              <SlidersHorizontal className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">
                {lang === 'bn' ? 'এআই রেভিনিউ স্টিমুলেটর (মাসিক প্রফিট পূর্বাভাস)' : 'AI Revenue Simulator & Discount Calculator'}
              </h3>
              <p className="text-xs text-slate-400">Simulate revenue growth by adjusting AI promotional offer sliders</p>
            </div>
          </div>

          <div className="text-right">
            <div className="text-xs text-slate-400 font-medium">Projected Monthly Revenue</div>
            <div className="text-xl md:text-2xl font-black text-emerald-400 font-mono">
              {formatPrice(simulatedMonthlyUsd)}
            </div>
          </div>
        </div>

        <div className="space-y-2 bg-slate-950 p-4 rounded-xl border border-slate-800">
          <div className="flex justify-between text-xs font-bold text-slate-300">
            <span>{lang === 'bn' ? 'প্রোমোশনাল ডিসকাউন্ট অফার তীব্রতা:' : 'Promotional Bundle Discount Level:'} {discountMultiplier}%</span>
            <span className="text-emerald-400">+{Math.round(discountMultiplier * 1.5)}% Volume Growth</span>
          </div>
          <input 
            type="range"
            min="0"
            max="25"
            value={discountMultiplier}
            onChange={(e) => setDiscountMultiplier(Number(e.target.value))}
            className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
          />
        </div>
      </div>

      {/* 5. Key Performance Metric Grid (KPIs) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Revenue */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 relative overflow-hidden shadow-xl hover:border-slate-700 transition-all group">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{t('dailyRevenue')}</span>
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center font-bold group-hover:scale-110 transition-transform">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl lg:text-3xl font-black text-white">{formatPrice(liveStats.totalSalesUsd)}</span>
            <span className="text-xs font-bold text-emerald-400 flex items-center">
              <ArrowUpRight className="w-3.5 h-3.5" /> +14.2%
            </span>
          </div>
          <div className="mt-2 text-[11px] text-slate-500">vs. {formatPrice(13030.00)} yesterday</div>
        </div>

        {/* Total Orders */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 relative overflow-hidden shadow-xl hover:border-slate-700 transition-all group">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{t('transactions')}</span>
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
          <div className="mt-2 text-[11px] text-slate-500">Avg Ticket: {formatPrice(liveStats.avgTicketUsd)}</div>
        </div>

        {/* Due Ledger Balance ("বাকির খাতা") */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 relative overflow-hidden shadow-xl hover:border-slate-700 transition-all group">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">{t('dueLedger')}</span>
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center justify-center font-bold group-hover:scale-110 transition-transform">
              <Wallet className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl lg:text-3xl font-black text-amber-300">{formatPrice(liveStats.dueBalanceUsd)}</span>
            <span className="text-xs font-bold text-amber-400">({liveStats.dueAccountsCount} Customers)</span>
          </div>
          <div className="mt-2 text-[11px] text-slate-400 font-medium">bKash SMS reminder active</div>
        </div>

        {/* Active POS Terminals */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 relative overflow-hidden shadow-xl hover:border-slate-700 transition-all group">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{t('posTerminals')}</span>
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
      </div>

      {/* 6. Payment Method Ratio, Peak Hourly Sales & Leaderboard */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Hourly Sales Visual Chart */}
        <div className="lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-blue-400" /> {t('hourlySales')}
                </h3>
                <p className="text-xs text-slate-400">Real-time revenue performance across operating hours</p>
              </div>

              <span className="text-xs font-bold px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                Today (Live)
              </span>
            </div>

            {/* Bar Visual */}
            <div className="h-48 flex items-end gap-3 md:gap-6 pt-6 pb-2 px-2">
              {hourlySales.map((h, i) => {
                const heightPercent = Math.round((h.salesUsd / maxSales) * 100);
                return (
                  <div key={i} className="flex-1 flex flex-col items-center gap-2 group h-full justify-end">
                    <div className="text-[10px] font-bold text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">
                      {formatPrice(h.salesUsd)}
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
              <Flame className="w-4 h-4 text-amber-400" /> Peak Hour: <strong>12:00 PM ({formatPrice(4100)})</strong>
            </span>
            <span>Refreshed automatically</span>
          </div>
        </div>

        {/* Top Products Leaderboard */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center justify-center font-bold">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">{lang === 'bn' ? 'সর্বোচ্চ বিক্রীত পণ্যসমূহ' : 'Top Selling Products'}</h3>
                <p className="text-xs text-slate-400">Leaderboard by volume and revenue</p>
              </div>
            </div>

            <div className="space-y-3">
              {topSellingProducts.map((p, idx) => (
                <div key={idx} className="bg-slate-950 p-3 rounded-xl border border-slate-800/80 flex items-center justify-between text-xs">
                  <div className="space-y-0.5">
                    <div className="font-bold text-white flex items-center gap-2">
                      <span className="w-4 text-slate-500 font-mono text-[10px]">#{idx + 1}</span>
                      <span>{p.name}</span>
                    </div>
                    <div className="text-[10px] text-slate-400">{p.volume}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-emerald-400">{formatPrice(p.revenueUsd)}</div>
                    <div className="text-[10px] text-emerald-500 font-semibold">{p.growth}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 7. Live Transactions Feed */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-emerald-400" /> {t('recentTransactions')}
            </h3>
            <p className="text-xs text-slate-400">Live audit log with bKash, Nagad, Cash & Credit Card sales</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 uppercase font-semibold border-b border-slate-800">
              <tr>
                <th className="py-3 px-4">{t('orderId')}</th>
                <th className="py-3 px-4">{t('customer')}</th>
                <th className="py-3 px-4">{t('itemsSummary')}</th>
                <th className="py-3 px-4">{t('paymentMethod')}</th>
                <th className="py-3 px-4">{t('total')}</th>
                <th className="py-3 px-4">{t('time')}</th>
                <th className="py-3 px-4">{t('status')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-medium">
              {recentTransactions.map(tx => (
                <tr key={tx.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-3 px-4 font-mono font-bold text-blue-400">{tx.id}</td>
                  <td className="py-3 px-4 font-bold text-white">{tx.customer}</td>
                  <td className="py-3 px-4 text-slate-300">{tx.items}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2.5 py-1 rounded-md text-[11px] font-bold border ${
                      tx.method.includes('bKash') ? 'bg-pink-500/10 text-pink-300 border-pink-500/30' :
                      tx.method.includes('Nagad') ? 'bg-amber-500/10 text-amber-300 border-amber-500/30' :
                      tx.method.includes('Cash') ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30' :
                      'bg-blue-500/10 text-blue-300 border-blue-500/30'
                    }`}>
                      {tx.method}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-bold text-emerald-400">{formatPrice(tx.amountUsd)}</td>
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
