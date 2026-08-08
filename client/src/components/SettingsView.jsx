import React, { useState } from 'react';
import { Settings, Cpu, Database, Server, Shield, Zap, CheckCircle2, AlertCircle } from 'lucide-react';

export function SettingsView() {
  const [selectedModel, setSelectedModel] = useState('pro');
  const [offlineSync, setOfflineSync] = useState(true);
  const [hardwarePrinter, setHardwarePrinter] = useState(true);

  return (
    <div className="h-full flex flex-col gap-6 overflow-y-auto pr-1">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-900/40 via-slate-900 to-indigo-900/40 border border-slate-800 rounded-2xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 text-blue-400 font-bold text-xs uppercase tracking-wider mb-1">
            <Zap className="w-4 h-4" /> Pro Member Configuration
          </div>
          <h2 className="text-xl font-bold text-white">Full-Stack Architecture & Model Settings</h2>
          <p className="text-xs text-slate-400 mt-1">Configure live API endpoints, AI subagent models, and POS terminal hardware sync.</p>
        </div>

        <div className="px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold text-xs flex items-center gap-1.5">
          <CheckCircle2 className="w-4 h-4" /> System Operational
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* AI Model Selection */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base">Antigravity AI Model Preference</h3>
              <p className="text-xs text-slate-400">Select model priority for complex code & subagent tasks.</p>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <div 
              onClick={() => setSelectedModel('pro')}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                selectedModel === 'pro'
                  ? 'bg-blue-600/10 border-blue-500 text-white shadow-lg shadow-blue-500/10'
                  : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between font-bold text-sm">
                <span className="flex items-center gap-2">
                  Gemini Pro (`pro`)
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500 text-white font-bold">RECOMMENDED</span>
                </span>
                <input type="radio" checked={selectedModel === 'pro'} readOnly />
              </div>
              <p className="text-xs text-slate-400 mt-1">Best for multi-step reasoning, system architecture, deep debugging, and complex code generation.</p>
            </div>

            <div 
              onClick={() => setSelectedModel('flash')}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                selectedModel === 'flash'
                  ? 'bg-blue-600/10 border-blue-500 text-white shadow-lg shadow-blue-500/10'
                  : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between font-bold text-sm">
                <span>Gemini Flash (`flash`)</span>
                <input type="radio" checked={selectedModel === 'flash'} readOnly />
              </div>
              <p className="text-xs text-slate-400 mt-1">Fastest response times, ideal for quick routine edits, boilerplate, and search indexing.</p>
            </div>
          </div>
        </div>

        {/* Live Backend Services Status */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold">
              <Server className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base">Backend & Service Integration</h3>
              <p className="text-xs text-slate-400">Live health of system ports and database services.</p>
            </div>
          </div>

          <div className="space-y-2.5 text-xs">
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800">
              <span className="font-semibold text-slate-300">Express REST API Server (Port 5000)</span>
              <span className="font-bold text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Healthy
              </span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800">
              <span className="font-semibold text-slate-300">Django REST Gunicorn Server (Port 8000)</span>
              <span className="font-bold text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Healthy
              </span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800">
              <span className="font-semibold text-slate-300">PostgreSQL 16 Database (Port 5432)</span>
              <span className="font-bold text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Connected
              </span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800">
              <span className="font-semibold text-slate-300">IndexedDB Client Cache (Dexie.js)</span>
              <span className="font-bold text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Active
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
