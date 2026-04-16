import React from 'react';
import { motion } from 'motion/react';
import { 
  User, 
  Settings as SettingsIcon, 
  Bell, 
  ShieldCheck, 
  Layers, 
  Zap,
  Moon,
  Sun,
  Eye,
  Settings2,
  Sparkles,
  Wallet,
  Activity
} from 'lucide-react';
import { cn } from '../lib/utils';

export default function Settings() {
  const [activePersona, setActivePersona] = React.useState('analytical');
  const [appearance, setAppearance] = React.useState('dark');

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-20">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <h2 className="text-3xl font-bold tracking-tight text-on-background">System Settings</h2>
          <p className="text-on-surface-variant text-sm font-medium">Calibrate your intelligence parameters.</p>
        </div>
        <div className="bg-surface-container rounded-lg p-1 border border-white/5 flex gap-2">
           <button className="px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest bg-primary text-white rounded-md shadow-lg">Save</button>
           <button className="px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Default</button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        <div className="md:col-span-12 lg:col-span-8 flex flex-col gap-8">
          {/* Profile Section */}
          <section className="bg-surface-container rounded-2xl p-8 space-y-10 border border-white/10 shadow-sm">
            <div>
              <h3 className="text-lg font-bold">Profile Identity</h3>
              <p className="text-on-surface-variant text-xs font-medium opacity-70 mt-1">Personalize your system matrix.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest pl-1">Display Name</label>
                <input 
                  type="text" 
                  value="Alexander Vance"
                  className="w-full bg-background/50 border border-white/5 rounded-xl px-4 py-3 text-sm text-on-background focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest pl-1">Primary Email</label>
                <input 
                  type="email" 
                  value="alexander.vance@curator.io"
                  className="w-full bg-background/30 border border-white/5 rounded-xl px-4 py-3 text-sm text-on-background opacity-50 cursor-not-allowed outline-none"
                  disabled
                />
              </div>

              <div className="md:col-span-2 space-y-4">
                <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest pl-1">AI Persona Preference</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[
                    { id: 'analytical', title: 'Analytical', sub: 'Concise' },
                    { id: 'empathetic', title: 'Empathetic', sub: 'Social' },
                    { id: 'minimal', title: 'Minimalist', sub: 'Critical' },
                  ].map((p) => (
                    <button 
                      key={p.id}
                      onClick={() => setActivePersona(p.id)}
                      className={cn(
                        "p-5 rounded-xl border transition-all text-left space-y-1",
                        activePersona === p.id 
                          ? "bg-primary text-white border-primary shadow-lg shadow-primary/20" 
                          : "bg-background/20 border-white/5 hover:border-primary/30"
                      )}
                    >
                      <span className="text-sm font-bold block leading-tight">{p.title}</span>
                      <span className={cn("text-[10px] font-medium opacity-70", activePersona === p.id ? "text-white" : "text-on-surface-variant")}>{p.sub}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Sync Controls */}
          <section className="bg-surface-container rounded-2xl p-8 space-y-8 border border-white/10 shadow-sm">
            <div className="flex justify-between items-center pb-4 border-b border-white/5">
              <h3 className="text-lg font-bold">Intelligence Streams</h3>
              <div className="px-3 py-1 bg-secondary/10 rounded-md border border-secondary/20">
                <span className="text-[9px] font-bold text-secondary uppercase tracking-widest">Efficiency Mode</span>
              </div>
            </div>

            <div className="space-y-4">
              {[
                { title: 'Lifestyle Insights', sub: 'Heuristic daily summary.', enabled: true, icon: <Sparkles size={18} className="text-primary" /> },
                { title: 'Finance Metrics', sub: 'Real-time liquidity monitoring.', enabled: true, icon: <Wallet size={18} className="text-secondary" /> },
                { title: 'Biometric Pulse', sub: 'Metabolic stress signals.', enabled: false, icon: <Activity size={18} className="text-tertiary" /> },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-background/20 rounded-xl border border-white/5 transition-colors group">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-surface-container-highest/20 border border-white/5 flex items-center justify-center">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm tracking-tight group-hover:text-primary transition-colors">{item.title}</h4>
                      <p className="text-[10px] text-on-surface-variant font-medium">{item.sub}</p>
                    </div>
                  </div>
                  <div className={cn(
                    "w-10 h-5 rounded-full p-1 transition-all cursor-pointer relative",
                    item.enabled ? "bg-primary" : "bg-surface-container-highest"
                  )}>
                    <div className={cn(
                      "w-3 h-3 bg-white rounded-full transition-all",
                      item.enabled ? "translate-x-5" : "translate-x-0"
                    )} />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Rail Settings */}
        <div className="md:col-span-12 lg:col-span-4 flex flex-col gap-8">
          <section className="bg-surface-container rounded-2xl p-8 border border-white/10 shadow-sm space-y-8">
            <h3 className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest opacity-70">Appearance</h3>
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs">Standard Theme</span>
                <div className="flex bg-surface-container-highest/40 p-1 rounded-lg border border-white/5">
                  <button 
                    onClick={() => setAppearance('light')}
                    className={cn(
                      "flex items-center gap-2 px-3 py-1.5 rounded-md text-[10px] font-bold transition-all",
                      appearance === 'light' ? "bg-white shadow-md text-on-background" : "text-on-surface-variant"
                    )}
                  >
                    <Sun size={12} /> Light
                  </button>
                  <button 
                    onClick={() => setAppearance('dark')}
                    className={cn(
                      "flex items-center gap-2 px-3 py-1.5 rounded-md text-[10px] font-bold transition-all",
                      appearance === 'dark' ? "bg-primary text-white shadow-md" : "text-on-surface-variant"
                    )}
                  >
                    <Moon size={12} fill={appearance==='dark' ? "currentColor" : "none"} /> Dark
                  </button>
                </div>
              </div>

              <div className="p-4 bg-background/20 rounded-xl border border-white/5 space-y-2">
                <div className="flex justify-between items-center text-[10px] font-bold">
                  <span className="text-on-background">Auto-Night</span>
                  <span className="text-primary tracking-widest uppercase">19:42 On</span>
                </div>
                <p className="text-[9px] leading-relaxed text-on-surface-variant font-medium">Synced with local solar coordinates.</p>
              </div>
            </div>
          </section>

          <section className="bg-indigo-950/20 rounded-2xl p-8 border border-primary/20 shadow-xl relative overflow-hidden group">
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-primary/10 blur-3xl" />
            <div className="relative z-10 space-y-6">
              <h3 className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest opacity-70">Security Protocol</h3>
              <div className="flex items-center gap-4">
                <span className="text-4xl font-bold tracking-tighter text-indigo-400">L3</span>
                <div className="w-[1px] h-10 bg-white/10" />
                <div className="space-y-0.5">
                  <p className="text-[10px] font-bold text-secondary uppercase tracking-widest">Quantum-Sync</p>
                  <p className="text-[9px] text-on-surface-variant font-medium">Last Audit: 4m ago</p>
                </div>
              </div>
              <button className="w-full py-3 rounded-lg bg-background/40 border border-white/10 text-[10px] font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:border-primary/40 transition-all">
                <ShieldCheck size={16} /> Manage Keys
              </button>
            </div>
          </section>

          <section className="bg-gradient-to-br from-indigo-900/40 to-indigo-950/40 rounded-2xl p-8 border border-white/10 space-y-6 text-center shadow-2xl">
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary mx-auto ring-4 ring-primary/5">
              <Sparkles size={28} />
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-bold">Curator Prime</h3>
              <p className="text-[10px] text-on-surface-variant max-w-[200px] mx-auto font-medium">Access autonomous orchestration and predictive lifestyle models.</p>
            </div>
            <button className="w-full py-3 rounded-lg bg-primary text-white font-bold text-xs tracking-tight shadow-lg shadow-primary/20 active:scale-95 transition-all">
              Elevate Membership
            </button>
          </section>
        </div>
      </div>
    </div>
  );
}

