import React, { useState, useEffect } from 'react';
import { useLocale } from '../context/LocaleContext';
import { 
  Sparkles, 
  CheckCircle2, 
  Smartphone, 
  Printer, 
  ShieldCheck, 
  BrainCircuit, 
  ArrowRight, 
  PhoneCall, 
  MessageSquare, 
  Zap, 
  Globe, 
  DollarSign, 
  Layers,
  Star,
  Users,
  Building,
  Bot
} from 'lucide-react';

export const SalesLanding = ({ onGoToApp }) => {
  const { lang, formatPrice } = useLocale();
  const [liveBuyerNotification, setLiveBuyerNotification] = useState(null);

  // Simulated Live Social Proof Popups for Facebook Ad conversions
  const buyerNotifs = [
    { name: 'মোঃ রফিকুল ইসলাম (চট্টগ্রাম)', location: 'জিইসি সুপারশপ', plan: 'Pro AI Plan', time: '২ মিনিট আগে' },
    { name: 'M/S Al-Madina Grocery (ঢাকা)', location: 'মতিঝিল ব্রাঞ্চ', plan: 'Enterprise Plan', time: '৫ মিনিট আগে' },
    { name: 'Kazi Fashion House (সিলেট)', location: 'জিন্দাবাজার আউটলেট', plan: 'Pro AI Plan', time: '৮ মিনিট আগে' }
  ];

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setLiveBuyerNotification(buyerNotifs[index % buyerNotifs.length]);
      index++;
      setTimeout(() => setLiveBuyerNotification(null), 4000);
    }, 9000);

    return () => clearInterval(interval);
  }, []);

  const handleWhatsAppRedirect = () => {
    window.open('https://wa.me/8801700000000?text=Hello!%20I%20saw%20NovaPOS%20on%20Facebook.%20I%20want%20to%20get%20a%20free%20demo%20for%20my%20shop.', '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans relative overflow-x-hidden">
      {/* Live Social Proof Popup */}
      {liveBuyerNotification && (
        <div className="fixed bottom-5 left-5 z-50 bg-slate-900/95 border border-emerald-500/40 rounded-2xl p-4 shadow-2xl backdrop-blur-md flex items-center gap-3 animate-in fade-in slide-in-from-bottom-5 max-w-sm">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold flex-shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-bold text-white truncate">{liveBuyerNotification.name}</div>
            <div className="text-[11px] text-slate-400">{liveBuyerNotification.location} • {liveBuyerNotification.plan}</div>
            <div className="text-[10px] text-emerald-400 font-semibold">{liveBuyerNotification.time} কেনা হয়েছে</div>
          </div>
        </div>
      )}

      {/* Floating WhatsApp Quick Order Button */}
      <button
        onClick={handleWhatsAppRedirect}
        className="fixed bottom-5 right-5 z-50 bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-extrabold px-5 py-3.5 rounded-full shadow-2xl flex items-center gap-2 hover:scale-105 transition-transform border border-emerald-400/40"
      >
        <MessageSquare className="w-5 h-5 fill-slate-950" />
        <span className="text-sm">WhatsApp-এ কথা বলুন / ডেমো নিন</span>
      </button>

      {/* Hero Header Banner */}
      <header className="border-b border-slate-800 bg-slate-900/90 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-amber-500 flex items-center justify-center shadow-lg shadow-blue-500/20">
              <Layers className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="font-extrabold text-xl tracking-tight text-white">
                Nova<span className="text-blue-500">POS</span> AI
              </span>
              <span className="ml-2 px-2 py-0.5 rounded text-[10px] font-extrabold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                #1 RETAIL SAAS
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleWhatsAppRedirect}
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-bold hover:bg-emerald-500/20 transition-all"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>+880 1700-000000</span>
            </button>

            <button
              onClick={onGoToApp}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-extrabold text-xs shadow-lg shadow-blue-600/30 transition-all flex items-center gap-2"
            >
              <span>লাইভ ড্যাশবোর্ড ট্রাই করুন</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Facebook Landing Hero */}
      <section className="relative py-16 md:py-24 px-4 max-w-6xl mx-auto text-center space-y-8">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-500/20 to-indigo-500/20 border border-amber-500/30 text-amber-300 text-xs font-extrabold shadow-lg">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>বাংলাদেশের মুদি দোকান ও আন্তর্জাতিক সুপারশপের জন্য বিশ্বের ১ নম্বর এআই POS</span>
        </div>

        <h1 className="text-3xl md:text-6xl font-black text-white tracking-tight leading-tight max-w-4xl mx-auto">
          দোকানের বিক্রি বাড়ান <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-amber-400 bg-clip-text text-transparent">জেমিয়াই এআই & বিকাশ পেমেন্ট</span> সহ স্মার্ট POS সিস্টেমে!
        </h1>

        <p className="text-slate-300 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
          কোনো ঝামেলা ছাড়াই চালান আপনার দোকান। ১-ক্লিকে **বিকাশ/নগদ পেমেন্ট**, **বাকির খাতা SMS**, **স্টক শেষ হওয়ার এআই সতর্কতা**, এবং **থার্মাল রসিদ প্রিন্ট**—সবকিছু এক সফটওয়্যারে!
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button
            onClick={onGoToApp}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600 hover:from-blue-500 hover:to-indigo-500 text-white font-extrabold text-base shadow-xl shadow-blue-600/30 transition-all flex items-center justify-center gap-3 border border-blue-400/30"
          >
            <span>ফ্রি ডেমো ব্যবহার করে দেখুন</span>
            <ArrowRight className="w-5 h-5" />
          </button>

          <button
            onClick={handleWhatsAppRedirect}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-emerald-400 border border-emerald-500/30 font-extrabold text-base transition-all flex items-center justify-center gap-3"
          >
            <MessageSquare className="w-5 h-5 text-emerald-400" />
            <span>WhatsApp-এ অফার জানুন</span>
          </button>
        </div>

        {/* Trust Badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-12 max-w-4xl mx-auto">
          <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-2xl space-y-1">
            <div className="text-2xl font-black text-emerald-400">১,৪৫০+</div>
            <div className="text-xs text-slate-400 font-semibold">সক্রিয় দোকান ও আউটলেট</div>
          </div>
          <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-2xl space-y-1">
            <div className="text-2xl font-black text-blue-400">১০০% অফলাইন</div>
            <div className="text-xs text-slate-400 font-semibold">ইন্টারনেট ছাড়াও চলে</div>
          </div>
          <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-2xl space-y-1">
            <div className="text-2xl font-black text-amber-400">bKash / Nagad</div>
            <div className="text-xs text-slate-400 font-semibold">অটো পেমেন্ট ভেরিফিকেশন</div>
          </div>
          <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-2xl space-y-1">
            <div className="text-2xl font-black text-indigo-400">Gemini AI</div>
            <div className="text-xs text-slate-400 font-semibold">স্মার্ট স্টক ও প্রফিট এআই</div>
          </div>
        </div>
      </section>

      {/* Why it is the World Best POS Section */}
      <section className="py-16 bg-slate-900/60 border-y border-slate-800 px-4">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <h2 className="text-2xl md:text-4xl font-black text-white">কেন NovaPOS বিশ্বের সেরা ও সবচেয়ে জনপ্রিয়?</h2>
            <p className="text-slate-400 text-sm max-w-xl mx-auto">обычный POS সফটওয়্যারের সাথে NovaPOS-এর পার্থক্য যা আপনার ব্যবসাকে ২ গুণ দ্রুত বৃদ্ধি করে:</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-950 border border-slate-800 p-6 rounded-3xl space-y-3 hover:border-blue-500/50 transition-all">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center justify-center font-bold">
                <BrainCircuit className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">১. জেমিয়াই এআই রিস্টক ফোরকাস্ট</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                চাল, ডাল, সয়াবিন তেল বা প্রয়োজনীয় পণ্য কবে শেষ হবে তা আগে থেকেই এআই হিসাব করে জানিয়ে দেয়। ফলে দোকান কখনো স্টকআউট হয় না।
              </p>
            </div>

            <div className="bg-slate-950 border border-slate-800 p-6 rounded-3xl space-y-3 hover:border-emerald-500/50 transition-all">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center font-bold">
                <Smartphone className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">২. বাকির খাতা & bKash SMS</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                কাস্টমারের বাকি হিসাব রাখা এবং ১-ক্লিকে বিকাশ/নগদ পেমেন্ট লিংক SMS পাঠানোর সুবিধা, যা বাকির টাকা দ্রুত আদায় নিশ্চিত করে।
              </p>
            </div>

            <div className="bg-slate-950 border border-slate-800 p-6 rounded-3xl space-y-3 hover:border-indigo-500/50 transition-all">
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 flex items-center justify-center font-bold">
                <Globe className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">৩. বাংলা 🇧🇩 & BDT কারেন্সি সহ আন্তর্জাতিক মান</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                সম্পূর্ণ বাংলা ইন্টারফেস এবং ৳ BDT, $ USD ও € EUR সুইচার। বাংলাদেশের মুদি দোকান থেকে শুরু করে লন্ডনের সুপারশপ—সবাই ব্যবহারযোগ্য।
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Plans Section */}
      <section className="py-16 px-4 max-w-6xl mx-auto space-y-12">
        <div className="text-center space-y-3">
          <h2 className="text-2xl md:text-4xl font-black text-white">স্বচ্ছ ও সাশ্রয়ী সাবস্ক্রিপশন প্ল্যান</h2>
          <p className="text-slate-400 text-sm">আপনার দোকানের জন্য সেরা প্ল্যানটি বেছে নিন (১৪ দিনের ফ্রি ট্রায়ালসহ)</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Starter Plan */}
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">মুদি দোকান / স্টার্টার</span>
              <div className="text-3xl font-black text-white">৳৯৯৯ <span className="text-xs text-slate-500 font-normal">/ মাস</span></div>
              <p className="text-xs text-slate-400">ছোট রিটেইল দোকান ও মুদি দোকানের জন্য আদর্শ।</p>
              <ul className="space-y-2.5 text-xs text-slate-300">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> অনলিমিটেড সেলস ও পিওএস</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> বিকাশ & নগদ পেমেন্ট</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> বাকির খাতা ম্যানেজমেন্ট</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> ৮০মিমি থার্মাল প্রিন্ট</li>
              </ul>
            </div>
            <button onClick={handleWhatsAppRedirect} className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs">
              স্টার্টার প্ল্যান শুরু করুন
            </button>
          </div>

          {/* Pro AI Plan (Recommended) */}
          <div className="bg-gradient-to-b from-indigo-950 to-slate-900 border-2 border-indigo-500 p-6 rounded-3xl space-y-6 flex flex-col justify-between shadow-2xl relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-indigo-500 text-white font-extrabold text-[10px] tracking-wider uppercase">
              MOST POPULAR (সর্বাধিক জনপ্রিয়)
            </div>
            <div className="space-y-4">
              <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider">সুপারশপ & প্রফেশনাল এআই</span>
              <div className="text-3xl font-black text-white">৳২,৯৯৯ <span className="text-xs text-slate-500 font-normal">/ মাস</span></div>
              <p className="text-xs text-indigo-200">সুপারমার্কেট, লাইফস্টাইল ব্র্যান্ড ও চেইনের জন্য।</p>
              <ul className="space-y-2.5 text-xs text-slate-200">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> স্টার্টার প্ল্যানের সব ফিচার</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> জেমিয়াই এআই স্টক পূর্বাভাসের সামারি</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> এআই প্রফিট & বান্ডিল অফার</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> অটো সপ্লায়ার PO জেনারেটর</li>
              </ul>
            </div>
            <button onClick={handleWhatsAppRedirect} className="w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-black text-xs shadow-lg shadow-indigo-600/30">
              প্রো এআই প্ল্যান বেছে নিন
            </button>
          </div>

          {/* Enterprise Plan */}
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">এন্টারপ্রাইজ মাল্টি-ব্রাঞ্চ</span>
              <div className="text-3xl font-black text-white">৳৭,৯৯৯ <span className="text-xs text-slate-500 font-normal">/ মাস</span></div>
              <p className="text-xs text-slate-400">একাধিক শাখা ও বড় ব্র্যান্ডের জন্য।</p>
              <ul className="space-y-2.5 text-xs text-slate-300">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> প্রো প্ল্যানের সব সুবিধা</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> অনলিমিটেড মাল্টি-ব্রাঞ্চ আউটলেট</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> কাস্টম ডোমেইন & এপিআই অ্যাক্সেস</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> ২৪/৭ ডেডিকেটেড ম্যানেজার সাপোর্ট</li>
              </ul>
            </div>
            <button onClick={handleWhatsAppRedirect} className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs">
              এন্টারপ্রাইজ প্ল্যান ডেমো
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 text-center text-xs text-slate-500">
        <p>© 2026 NovaPOS AI Enterprise Platform. All rights reserved.</p>
        <p className="mt-1">Designed for High-Converting Facebook Ads & Global Retail Scale.</p>
      </footer>
    </div>
  );
};
